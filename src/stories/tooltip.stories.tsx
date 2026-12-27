import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip"

const meta = preview.meta({
  title: "UI/Tooltip",
  component: Tooltip,
})

export const Default = meta.story({
  render: () => (
    <TooltipTrigger>
      <Button variant="outline">Save</Button>
      <Tooltip>
        Save document <Kbd>⌘S</Kbd>
      </Tooltip>
    </TooltipTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    // Keyboard focus shows the tooltip without moving the pointer.
    await userEvent.tab()
    await canvas.findByRole("button", { name: "Save" })
    await screen.findByRole("tooltip")
  },
})

export const Placements = meta.story({
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <TooltipTrigger key={placement}>
          <Button variant="outline" className="capitalize">
            {placement}
          </Button>
          <Tooltip placement={placement}>Placed {placement}</Tooltip>
        </TooltipTrigger>
      ))}
    </div>
  ),
})
