import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = preview.meta({
  title: "UI/Checkbox",
  component: Checkbox,
  args: { "aria-label": "Accept terms", onChange: fn() },
  argTypes: {
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isIndeterminate: { control: "boolean" },
  },
})

export const Default = meta.story()

export const Checked = meta.story({ args: { defaultSelected: true } })

export const Indeterminate = meta.story({ args: { isIndeterminate: true } })

export const Invalid = meta.story({ args: { isInvalid: true } })

export const Disabled = meta.story({
  args: { isDisabled: true, defaultSelected: true },
})

export const WithLabel = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="checkbox-autosave" defaultSelected />
      <Label htmlFor="checkbox-autosave">Save automatically</Label>
    </div>
  ),
})
