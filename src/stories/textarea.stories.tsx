import preview from "../../.storybook/preview"
import { Textarea } from "@/components/ui/textarea"

const meta = preview.meta({
  title: "UI/Textarea",
  component: Textarea,
  args: {
    "aria-label": "Notes",
    placeholder: "Write something…",
    className: "w-80",
  },
  argTypes: { disabled: { control: "boolean" } },
})

export const Default = meta.story()

export const Filled = meta.story({
  args: {
    defaultValue:
      "The textarea grows with its content.\n\nAdd a few more lines to see it.",
  },
})

export const Invalid = meta.story({ args: { "aria-invalid": true } })

export const Disabled = meta.story({ args: { disabled: true } })
