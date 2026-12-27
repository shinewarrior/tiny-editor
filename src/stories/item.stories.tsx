import preview from "../../.storybook/preview"
import { CaretRightIcon, FileTextIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

const meta = preview.meta({
  title: "UI/Item",
  component: Item,
  args: {
    className: "w-96",
    children: (
      <>
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Meeting notes</ItemTitle>
          <ItemDescription>Edited 5 minutes ago</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Open
          </Button>
        </ItemActions>
      </>
    ),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline", "muted"] },
    size: { control: "inline-radio", options: ["xs", "sm", "default"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Outline = meta.story({ args: { variant: "outline" } })

export const Muted = meta.story({ args: { variant: "muted" } })

export const AsLink = meta.story({
  render: () => (
    <Item href="#" variant="outline" className="w-96">
      <ItemContent>
        <ItemTitle>Keyboard shortcuts</ItemTitle>
      </ItemContent>
      <ItemActions>
        <CaretRightIcon />
      </ItemActions>
    </Item>
  ),
})

export const Group = meta.story({
  render: () => (
    <ItemGroup className="w-96">
      <Item role="listitem" size="sm">
        <ItemContent>
          <ItemTitle>Meeting notes</ItemTitle>
          <ItemDescription>Edited 5 minutes ago</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item role="listitem" size="sm">
        <ItemContent>
          <ItemTitle>Roadmap</ItemTitle>
          <ItemDescription>Edited yesterday</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
})
