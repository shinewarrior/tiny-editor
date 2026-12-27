import preview from "../../.storybook/preview"
import { Separator } from "@/components/ui/separator"

const meta = preview.meta({
  title: "UI/Separator",
  component: Separator,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
})

export const Horizontal = meta.story({
  render: () => (
    <div className="grid w-72 gap-3 text-sm">
      <div>Above</div>
      <Separator />
      <div>Below</div>
    </div>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>Write</span>
      <Separator orientation="vertical" />
      <span>Preview</span>
      <Separator orientation="vertical" />
      <span>History</span>
    </div>
  ),
})
