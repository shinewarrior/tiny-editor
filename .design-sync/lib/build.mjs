// Builds the component library that design-sync publishes. The repo is an app
// and has no library build of its own. Run from the repo root:
//   node .design-sync/lib/build.mjs
// Output: .design-sync/.cache/pkg/ (index.js, styles.css, fonts, types/, docs/).
import { spawnSync } from "node:child_process"
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join, relative, resolve, sep } from "node:path"
import { build } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { writeDocs } from "./docs.mjs"

const root = resolve(import.meta.dirname, "../..")
const lib = join(root, ".design-sync/lib")
const out = join(root, ".design-sync/.cache/pkg")
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const files = (dir) => readdirSync(join(root, dir)).filter((f) => /\.tsx?$/.test(f)).sort()
  .map((f) => `${dir}/${f.replace(/\.tsx?$/, "")}`)
const modules = [...files("src/components/ui"), ...files("src/hooks"), "src/lib/utils"]
const entry = join(root, ".design-sync/.cache/lib-entry.ts")
writeFileSync(entry, [
  ...modules.map((m) => `export * from "../../${m}"`),
  `export * from "../lib/extras"`, "",
].join("\n"))

// Claude Design's canvas runs React 18. Two React 19 features in the source
// break there, so the published build spells them the way both versions accept:
// <XContext> as a provider, and `ref` as a plain prop on components that are
// used as triggers (React 18 drops it unless the component uses forwardRef; the
// base is called, not rendered, or the ref would be dropped again).
const refComponents = {
  button: ["Button", "LinkButton"], toggle: ["Toggle"], badge: ["Badge"],
  "input-group": ["InputGroupButton"], sidebar: ["SidebarMenuButton", "SidebarTrigger"],
}
const react18 = {
  name: "react-18-compat",
  enforce: "pre",
  transform(code, id) {
    const file = id.match(/src\/components\/ui\/([\w-]+)\.tsx$/)?.[1]
    if (!file) return
    let result = code.replace(/<(\/?)([A-Z]\w*Context)(?=[\s>])(?!\s*[,|&])/g, "<$1$2.Provider")
    for (const name of refComponents[file] ?? []) {
      if (!new RegExp(`^function ${name}\\(`, "m").test(code)) throw new Error(`react-18-compat: no function ${name} in ${file}.tsx`)
      result = result.replace(new RegExp(`^function ${name}\\(`, "m"), `function ${name}Base(`)
        + `\nconst ${name}: any = React.forwardRef<any, any>((props, ref) => ${name}Base(ref ? { ...props, ref } : props))\n${name}.displayName = "${name}"\n`
      if (!/import \* as React from "react"/.test(result)) result = `import * as React from "react"\n${result}`
    }
    return result === code ? undefined : { code: result, map: null }
  },
}

const shared = { root, configFile: false, logLevel: "warn", publicDir: false }
await build({
  ...shared,
  plugins: [react18, react()],
  resolve: { tsconfigPaths: true, alias: { "@": join(root, "src") } },
  build: {
    outDir: out, emptyOutDir: false, minify: false, target: "es2022",
    lib: { entry, formats: ["es"], fileName: () => "index.js" },
    rolldownOptions: { external: (id) => !/^[./]|^@\/|^\0/.test(id) && !id.startsWith(root) },
  },
})
await build({
  ...shared,
  base: "./",
  plugins: [tailwindcss()],
  build: {
    outDir: out, emptyOutDir: false, cssMinify: false, assetsInlineLimit: 0,
    rolldownOptions: {
      input: { styles: join(lib, "styles.css") },
      output: { assetFileNames: (a) => /\.css$/.test(a.names?.[0] ?? "") ? "styles.css" : "fonts/[name][extname]" },
    },
  },
})

const types = join(out, "types")
const tsc = spawnSync(join(root, "node_modules/.bin/tsc"), ["-p", join(lib, "tsconfig.json"), "--outDir", types, "--pretty", "false"], { encoding: "utf8" })
// tsc can't name useDirection()'s return type under pnpm (TS2883) and emits no
// file for direction.tsx, so its declaration is kept by hand in direction.d.ts.
const errors = (tsc.stdout + tsc.stderr).split("\n").filter((l) => /error TS/.test(l))
const unexpected = errors.filter((l) => !/ui\/direction\.tsx.*TS2883/.test(l))
if (tsc.error || unexpected.length || (tsc.status && !errors.length)) {
  console.error(unexpected.join("\n") || tsc.error || tsc.stdout + tsc.stderr)
  process.exit(1)
}
const direction = join(types, "src/components/ui/direction.d.ts")
if (!existsSync(direction)) copyFileSync(join(lib, "direction.d.ts"), direction)
// Declarations keep the "@/" alias, which means nothing outside this repo.
for (const f of readdirSync(types, { recursive: true }).filter((f) => f.endsWith(".d.ts"))) {
  const p = join(types, f)
  writeFileSync(p, readFileSync(p, "utf8").replace(/(["'])@\/([^"']+)\1/g, (_, q, t) => {
    const r = relative(dirname(p), join(types, "src", t)).split(sep).join("/")
    return q + (r.startsWith(".") ? r : `./${r}`) + q
  }))
}
writeFileSync(join(types, "index.d.ts"), [
  ...modules.map((m) => `export * from "./${m}"`),
  `export * from "./.design-sync/lib/extras"`, "",
].join("\n"))
writeDocs({ root, out })
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
writeFileSync(join(out, "package.json"), JSON.stringify({
  name: "tiny-editor", version, type: "module", module: "index.js", types: "types/index.d.ts",
}, null, 2) + "\n")
console.log("built", relative(root, out))
