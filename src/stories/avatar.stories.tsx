import preview from "../../.storybook/preview"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"

import { placeholderImage } from "./placeholder"

const meta = preview.meta({
  title: "UI/Avatar",
  component: Avatar,
  args: {
    children: (
      <>
        <AvatarImage src={placeholderImage} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </>
    ),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default", "lg"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Fallback = meta.story({
  args: { children: <AvatarFallback>AL</AvatarFallback> },
})

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>M</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
    </div>
  ),
})

export const WithBadge = meta.story({
  render: () => (
    <Avatar>
      <AvatarFallback>AL</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  ),
})

export const Group = meta.story({
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>KJ</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
})
