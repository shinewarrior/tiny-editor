import preview from "../../.storybook/preview"
import { ScrollArea } from "@/components/ui/scroll-area"

const versions = Array.from({ length: 40 }, (_, index) => `Version ${40 - index}`)

const meta = preview.meta({
  title: "UI/Scroll Area",
  component: ScrollArea,
})

export const Vertical = meta.story({
  render: () => (
    <ScrollArea
      tabIndex={0}
      role="region"
      aria-label="Versions"
      className="h-64 w-56 rounded-md border p-4"
    >
      <ul className="grid gap-2 text-sm">
        {versions.map((version) => (
          <li key={version}>{version}</li>
        ))}
      </ul>
    </ScrollArea>
  ),
})

export const Horizontal = meta.story({
  render: () => (
    <ScrollArea
      tabIndex={0}
      role="region"
      aria-label="Versions"
      className="w-80 rounded-md border p-4"
    >
      <ul className="flex w-max gap-3 text-sm">
        {versions.slice(0, 12).map((version) => (
          <li key={version} className="rounded-md bg-muted px-4 py-8">
            {version}
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
})
