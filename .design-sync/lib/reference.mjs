// Builds the reference Storybook that previews are compared against. Run from
// the repo root: node .design-sync/lib/reference.mjs
import { spawnSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "../..")
const out = join(root, ".design-sync/sb-reference")
const r = spawnSync(join(root, "node_modules/.bin/storybook"), ["build", "-c", ".storybook", "-o", out, "--quiet"], {
  cwd: root, stdio: "inherit", env: { ...process.env, CI: "1", STORYBOOK_DISABLE_TELEMETRY: "1" },
})
if (r.status) process.exit(r.status ?? 1)
// The capture waits for the story's first element to be visible. input-otp puts
// a <noscript> first and sonner an empty <section>, so those two get a 1px
// marker in front of them. It paints nothing.
const page = join(out, "iframe.html")
writeFileSync(page, readFileSync(page, "utf8").replace("</head>", `<script>
new MutationObserver(() => {
  const root = document.getElementById("storybook-root")
  if (!root?.firstElementChild?.matches("noscript, section[aria-live]")) return
  const marker = document.createElement("div")
  marker.style.cssText = "position:absolute;width:1px;height:1px"
  root.prepend(marker)
}).observe(document, { childList: true, subtree: true })
</script></head>`))
