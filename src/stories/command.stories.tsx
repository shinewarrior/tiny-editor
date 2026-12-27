import preview from "../../.storybook/preview"
import { useState } from "react"
import { screen } from "storybook/test"
import {
  FileTextIcon,
  GearIcon,
  MoonIcon,
  PlusIcon,
} from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

const palette = (
  <>
    <CommandInput placeholder="Type a command…" />
    <CommandList
      aria-label="Commands"
      renderEmptyState={() => <CommandEmpty>No results found.</CommandEmpty>}
    >
      <CommandGroup heading="Documents">
        <CommandItem textValue="New document">
          <PlusIcon />
          New document
          <CommandShortcut>⌘N</CommandShortcut>
        </CommandItem>
        <CommandItem textValue="Open recent">
          <FileTextIcon />
          Open recent
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Preferences">
        <CommandItem textValue="Toggle dark mode">
          <MoonIcon />
          Toggle dark mode
        </CommandItem>
        <CommandItem textValue="Settings">
          <GearIcon />
          Settings
          <CommandShortcut>⌘,</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </>
)

function CommandDialogExample() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="outline" onPress={() => setOpen(true)}>
        Open palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>{palette}</Command>
      </CommandDialog>
    </>
  )
}

const meta = preview.meta({
  title: "UI/Command",
  component: Command,
})

export const Default = meta.story({
  render: () => (
    <Command className="w-96 rounded-lg border shadow-md">{palette}</Command>
  ),
})

export const InDialog = meta.story({
  render: () => <CommandDialogExample />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open palette" }))
    await screen.findByRole("dialog")
  },
})
