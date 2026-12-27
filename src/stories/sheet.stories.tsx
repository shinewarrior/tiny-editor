import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const meta = preview.meta({
  title: "UI/Sheet",
  component: Sheet,
})

export const Default = meta.story({
  render: () => (
    <SheetTrigger>
      <Button variant="outline">Open settings</Button>
      <Sheet>
        <SheetHeader>
          <SheetTitle>Document settings</SheetTitle>
          <SheetDescription>Changes apply to this document.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose>Done</SheetClose>
        </SheetFooter>
      </Sheet>
    </SheetTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open settings" }))
    await screen.findByRole("dialog")
  },
})

export const Sides = meta.story({
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <SheetTrigger key={side}>
          <Button variant="outline" className="capitalize">
            {side}
          </Button>
          <Sheet side={side}>
            <SheetHeader>
              <SheetTitle>Opened from the {side}</SheetTitle>
              <SheetDescription>Click outside to close.</SheetDescription>
            </SheetHeader>
          </Sheet>
        </SheetTrigger>
      ))}
    </div>
  ),
})
