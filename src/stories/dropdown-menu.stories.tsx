import preview from "../../.storybook/preview"
import { screen } from "storybook/test"
import { CopyIcon, PencilIcon, TrashIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const meta = preview.meta({
  title: "UI/Dropdown Menu",
  component: DropdownMenu,
})

export const Default = meta.story({
  render: () => (
    <DropdownMenuTrigger>
      <Button variant="outline">Actions</Button>
      <DropdownMenu className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Document</DropdownMenuLabel>
          <DropdownMenuItem textValue="Rename">
            <PencilIcon />
            Rename
            <DropdownMenuShortcut>F2</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem textValue="Duplicate">
            <CopyIcon />
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Export as</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Markdown</DropdownMenuItem>
              <DropdownMenuItem>HTML</DropdownMenuItem>
              <DropdownMenuItem>PDF</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" textValue="Delete">
          <TrashIcon />
          Delete
        </DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }))
    await screen.findByRole("menu")
  },
})

export const SingleSelection = meta.story({
  render: () => (
    <DropdownMenuTrigger>
      <Button variant="outline">Sort by</Button>
      <DropdownMenu selectionMode="single" defaultSelectedKeys={["edited"]}>
        <DropdownMenuItem id="edited">Last edited</DropdownMenuItem>
        <DropdownMenuItem id="created">Date created</DropdownMenuItem>
        <DropdownMenuItem id="name">Name</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  ),
})

export const MultipleSelection = meta.story({
  render: () => (
    <DropdownMenuTrigger>
      <Button variant="outline">View</Button>
      <DropdownMenu
        selectionMode="multiple"
        defaultSelectedKeys={["toolbar", "outline"]}
      >
        <DropdownMenuItem id="toolbar">Toolbar</DropdownMenuItem>
        <DropdownMenuItem id="outline">Outline</DropdownMenuItem>
        <DropdownMenuItem id="count">Word count</DropdownMenuItem>
      </DropdownMenu>
    </DropdownMenuTrigger>
  ),
})
