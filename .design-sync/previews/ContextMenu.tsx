// A copy of the story, not an import of it: the story takes its trigger from
// react-aria-components directly, which would be a second copy with contexts of
// its own. Its play() uses fireEvent, which previews stub.
import { AriaButton, ContextMenu, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "tiny-editor"
import { Played } from "../lib/story"

async function open({ canvas }: any) {
  const trigger = canvas.getByRole("button", { name: "Right-click here" })
  const { left, top } = trigger.getBoundingClientRect()
  trigger.dispatchEvent(new MouseEvent("contextmenu", {
    bubbles: true, cancelable: true, button: 2, clientX: left + 40, clientY: top + 40,
  }))
}

export const Default = () => (
  <Played play={open}>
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
  </Played>
)
