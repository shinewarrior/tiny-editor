import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import { buttonVariants } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

const meta = preview.meta({
  title: "UI/Drawer",
  component: Drawer,
})

export const Default = meta.story({
  render: () => (
    <Drawer showSwipeHandle>
      <DrawerTrigger className={buttonVariants({ variant: "outline" })}>
        Share
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share document</DrawerTitle>
          <DrawerDescription>
            Anyone with the link can read it. Swipe down to close.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose className={buttonVariants()}>Copy link</DrawerClose>
          <DrawerClose className={buttonVariants({ variant: "outline" })}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    await screen.findByRole("dialog")
  },
})

export const Directions = meta.story({
  render: () => (
    <div className="flex gap-3">
      {(["up", "right", "down", "left"] as const).map((direction) => (
        <Drawer key={direction} swipeDirection={direction}>
          <DrawerTrigger
            className={buttonVariants({
              variant: "outline",
              className: "capitalize",
            })}
          >
            {direction}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Swipe {direction} to close</DrawerTitle>
              <DrawerDescription>Or click outside.</DrawerDescription>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
})
