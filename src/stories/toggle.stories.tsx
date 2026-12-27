import preview from "../../.storybook/preview"
import { fn } from "storybook/test"
import { TextBIcon, TextItalicIcon } from "@phosphor-icons/react"

import { Toggle } from "@/components/ui/toggle"

const meta = preview.meta({
  title: "UI/Toggle",
  component: Toggle,
  args: {
    "aria-label": "Bold",
    children: <TextBIcon />,
    onChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "outline"] },
    size: { control: "inline-radio", options: ["sm", "default", "lg"] },
    isDisabled: { control: "boolean" },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Selected = meta.story({ args: { defaultSelected: true } })

export const Outline = meta.story({ args: { variant: "outline" } })

export const WithText = meta.story({
  render: () => (
    <Toggle variant="outline">
      <TextItalicIcon />
      Italic
    </Toggle>
  ),
})

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      <Toggle variant="outline" size="sm">
        Small
      </Toggle>
      <Toggle variant="outline">Default</Toggle>
      <Toggle variant="outline" size="lg">
        Large
      </Toggle>
    </div>
  ),
})

export const Disabled = meta.story({ args: { isDisabled: true } })
