import preview from "../../.storybook/preview"
import { fireEvent, screen } from "storybook/test"
import { Button as AriaButton } from "react-aria-components"

import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const meta = preview.meta({
  title: "UI/Context Menu",
  component: ContextMenu,
})

export const Default = meta.story({
  render: () => (
    <ContextMenuTrigger>
      <AriaButton className="flex h-40 w-80 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click here
      </AriaButton>
      <ContextMenu className="w-52">
        <ContextMenuGroup>
          <ContextMenuLabel>Selection</ContextMenuLabel>
          <ContextMenuItem textValue="Cut">
            Cut
            <ContextMenuShortcut>⌘X</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem textValue="Copy">
            Copy
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Turn into</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Heading</ContextMenuItem>
              <ContextMenuItem>Quote</ContextMenuItem>
              <ContextMenuItem>Code block</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenu>
    </ContextMenuTrigger>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Right-click here" })
    const { left, top } = trigger.getBoundingClientRect()

    fireEvent.contextMenu(trigger, {
      button: 2,
      clientX: left + 40,
      clientY: top + 40,
    })
    await screen.findByRole("menu")
  },
})
