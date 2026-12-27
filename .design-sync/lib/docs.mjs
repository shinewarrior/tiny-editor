// Writes one usage doc per component from its story file and its declarations:
// every part it exports, the stories as plain JSX, and the parts' prop types.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { parseSync } from "vite"

const groups = {
  Actions: "Button ButtonGroup Toggle ToggleGroup DropdownMenu ContextMenu Command",
  Forms: "Calendar Checkbox Combobox Field Input InputGroup InputOTP Label NativeSelect Questionnaire RadioGroup Select Slider Switch Textarea",
  Overlays: "AlertDialog Dialog Drawer HoverCard Popover Sheet Tooltip",
  Navigation: "Breadcrumb Pagination Sidebar Tabs",
  "Data display": "Avatar Badge Card Carousel ChartContainer CodeBlock Item Kbd Table",
  Feedback: "Alert Empty Progress Skeleton Spinner Toaster",
  Conversation: "Attachment Bubble Marker Message MessageScroller Trace",
  Layout: "Accordion AspectRatio Collapsible DirectionProvider ResizablePanelGroup ScrollArea Separator",
}
const groupOf = Object.fromEntries(Object.entries(groups).flatMap(([g, names]) => names.split(" ").map((n) => [n, g])))

const props = (object) => new Map((object?.properties ?? []).filter((p) => p.key).map((p) => [p.key.name ?? p.key.value, p]))
const dedent = (text) => {
  const lines = text.split("\n")
  const rest = lines.slice(1).filter((l) => l.trim()).map((l) => /^ */.exec(l)[0].length)
  const by = rest.length ? Math.min(...rest) : 0
  return lines.map((l, i) => (i ? l.slice(by) : l)).join("\n").trim()
}

export function writeDocs({ root, out }) {
  const dir = join(out, "docs")
  mkdirSync(dir, { recursive: true })
  for (const file of readdirSync(join(root, "src/stories")).filter((f) => f.endsWith(".stories.tsx")).sort()) {
    const code = readFileSync(join(root, "src/stories", file), "utf8")
    const { program, errors } = parseSync(file, code)
    if (errors.length) throw new Error(`${file}: ${errors[0].message}`)
    const text = (n) => code.slice(n.start, n.end)
    const imports = [], helpers = [], stories = []
    let meta
    const unwrap = (e) => { while (e?.type === "ParenthesizedExpression") e = e.expression; return e }
    for (const n of program.body) {
      if (n.type === "ImportDeclaration") {
        const from = n.source.value
        if (/storybook/.test(from)) continue
        if (from === "react" || from.startsWith("./")) helpers.push(from === "react" ? text(n) : `// ${n.specifiers.map((s) => s.local.name).join(", ")}: any image URL`)
        else imports.push(...n.specifiers.filter((s) => n.importKind !== "type" && s.importKind !== "type").map((s) => s.local.name))
        continue
      }
      const d = n.type === "ExportNamedDeclaration" ? n.declaration?.declarations?.[0] : n.declarations?.[0]
      if (n.type !== "ExportNamedDeclaration") {
        if (d?.id.name === "meta") meta = props(d.init.arguments[0])
        else helpers.push(text(n).replace(/= fn\(\)$/, "= (answers) => {}"))
        continue
      }
      stories.push([d.id.name, props(d.init.arguments[0])])
    }
    const name = meta.get("component").value.name
    const metaArgs = props(meta.get("args")?.value)

    let shown = false
    const example = ([key, story]) => {
      const render = unwrap(story.get("render")?.value ?? meta.get("render")?.value)
      const args = new Map([...metaArgs, ...props(story.get("args")?.value)])
      const attrs = [], children = args.get("children")?.value
      for (const [k, p] of args) {
        const value = text(p.value)
        if (k === "children" || value === "fn()") continue
        const attr = /^[a-zA-Z]+$/.test(k) || /^(aria|data)-/.test(k) ? k : null
        if (attr) attrs.push(p.value.type === "Literal" && typeof p.value.value === "string" ? `${attr}=${value}` : value === "true" ? attr : `${attr}={${value}}`)
      }
      if (render) {
        const body = unwrap(render.body)
        let jsx = dedent(body.type === "BlockStatement" ? text(render) : text(body))
          .replace("theme={globals.theme}", 'theme="light"')
        if (body.type !== "BlockStatement") {
          jsx = jsx.replace(/ \{\.\.\.args\}/g, attrs.map((a) => ` ${dedent(a)}`).join(""))
          // render: ({ value }) => ... : show where `value` comes from.
          const taken = (render.params?.[0]?.properties ?? []).map((q) => q.key?.name).filter((k) => args.has(k))
          jsx = taken.map((k) => `const ${k} = ${text(args.get(k).value)}\n`).join("") + jsx
        }
        const uses = /\{\.\.\.args\}/.test(jsx) ? (attrs.length ? `// args: ${attrs.join(" ").replace(/\s+/g, " ")}\n` : "") : ""
        return `// ${key}\n${uses}${jsx}`
      }
      let inner = children && dedent(text(unwrap(children)))
      if (inner && children.type === "Literal") inner = children.value
      else if (inner && !inner.startsWith("<")) inner = `{${inner}}`
      const fragment = inner && /^<>\n([\s\S]*)\n<\/>$/.exec(inner)
      if (fragment) inner = dedent(`\n${fragment[1]}`)
      // Stories that only change args share the first one's long children.
      if (inner?.includes("\n") && !story.get("args")?.value?.properties.some((p) => p.key?.name === "children")) {
        if (shown) inner = "{/* same children as above */}"
        shown = true
      }
      const open = `<${name}${attrs.map((a) => ` ${dedent(a)}`).join("")}`
      return `// ${key}\n${inner ? `${open}>\n${inner}\n</${name}>` : `${open} />`}`
    }

    const module = file.replace(".stories.tsx", "")
    const types = readFileSync(join(out, "types/src/components/ui", `${module}.d.ts`), "utf8")
      .replace(/^import .*\n/gm, "").replace(/^export \{[^}]*\};?\n?/gm, "").replace(/^declare /gm, "")
      .replace(/React\.JSX\.Element|import\("react"\)\.JSX\.Element/g, "JSX.Element").trim()
    const parts = [.../export \{([^}]*)\}/s.exec(readFileSync(join(root, "src/components/ui", `${module}.tsx`), "utf8"))[1].split(",")]
      .map((p) => p.trim()).filter((p) => p && !p.startsWith("type ")).map((p) => p.split(" as ").pop())
    const doc = [
      "---", `category: ${groupOf[name] ?? "Other"}`, "---",
      `Exports on \`window.TinyEditor\`: ${parts.map((p) => `\`${p}\``).join(", ")}.`, "",
      "## Examples", "", "```jsx",
      `const { ${[...new Set(imports)].sort().join(", ")} } = window.TinyEditor`,
      ...(helpers.length ? ["", helpers.join("\n\n")] : []), "",
      stories.map(example).join("\n\n"), "```", "",
      "## Types", "", "```ts", types, "```", "",
    ].join("\n")
    writeFileSync(join(dir, `${name}.md`), doc)
  }
}
