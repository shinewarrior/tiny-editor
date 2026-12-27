import preview from "../../.storybook/preview"
import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@phosphor-icons/react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const meta = preview.meta({
  title: "UI/Toggle Group",
  component: ToggleGroup,
  args: {
    "aria-label": "Text alignment",
    defaultSelectedKeys: ["left"],
    disallowEmptySelection: true,
    children: (
      <>
        <ToggleGroupItem id="left" aria-label="Align left">
          <TextAlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem id="center" aria-label="Align center">
          <TextAlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem id="right" aria-label="Align right">
          <TextAlignRightIcon />
        </ToggleGroupItem>
      </>
    ),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline"] },
    size: { control: "inline-radio", options: ["sm", "default", "lg"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    spacing: { control: { type: "range", min: 0, max: 8 } },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Outline = meta.story({ args: { variant: "outline" } })

export const Joined = meta.story({ args: { variant: "outline", spacing: 0 } })

export const Vertical = meta.story({
  args: { variant: "outline", orientation: "vertical" },
})

export const Multiple = meta.story({
  render: () => (
    <ToggleGroup
      aria-label="Text formatting"
      selectionMode="multiple"
      defaultSelectedKeys={["bold", "italic"]}
    >
      <ToggleGroupItem id="bold" aria-label="Bold">
        <TextBIcon />
      </ToggleGroupItem>
      <ToggleGroupItem id="italic" aria-label="Italic">
        <TextItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem id="underline" aria-label="Underline">
        <TextUnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
})
