import preview from "../../.storybook/preview"
import { expect, screen } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const meta = preview.meta({
  title: "UI/Popover",
  component: Popover,
})

export const Default = meta.story({
  render: () => (
    <PopoverTrigger>
      <Button variant="outline">Add link</Button>
      <Popover aria-label="Add link">
        <PopoverHeader>
          <PopoverTitle>Add link</PopoverTitle>
          <PopoverDescription>Paste or type a URL.</PopoverDescription>
        </PopoverHeader>
        <Input aria-label="URL" placeholder="https://" />
      </Popover>
    </PopoverTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add link" }))
    await expect(
      await screen.findByText("Paste or type a URL.")
    ).toBeInTheDocument()
  },
})

export const Placements = meta.story({
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <PopoverTrigger key={placement}>
          <Button variant="outline" className="capitalize">
            {placement}
          </Button>
          <Popover
            aria-label={placement}
            placement={placement}
            className="w-40 text-sm"
          >
            Placed {placement}
          </Popover>
        </PopoverTrigger>
      ))}
    </div>
  ),
})
