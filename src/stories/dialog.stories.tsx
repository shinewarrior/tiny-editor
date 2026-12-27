import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = preview.meta({
  title: "UI/Dialog",
  component: Dialog,
})

export const Default = meta.story({
  render: () => (
    <DialogTrigger>
      <Button variant="outline">Rename</Button>
      <Dialog>
        <DialogHeader>
          <DialogTitle>Rename document</DialogTitle>
          <DialogDescription>Pick a name you will recognise.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="dialog-name">Name</Label>
          <Input id="dialog-name" defaultValue="Meeting notes" />
        </div>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <DialogClose variant="default">Save</DialogClose>
        </DialogFooter>
      </Dialog>
    </DialogTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rename" }))
    await screen.findByRole("dialog")
  },
})

export const WithoutCloseButton = meta.story({
  render: () => (
    <DialogTrigger>
      <Button variant="outline">About</Button>
      <Dialog showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>About this editor</DialogTitle>
          <DialogDescription>
            Press Escape or click outside to close.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </Dialog>
    </DialogTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "About" }))
    await screen.findByRole("dialog")
  },
})
