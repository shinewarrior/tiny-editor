import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

const meta = preview.meta({
  title: "UI/Switch",
  component: Switch,
  args: { "aria-label": "Focus mode", onChange: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default"] },
    isDisabled: { control: "boolean" },
  },
})

export const Default = meta.story()

export const On = meta.story({ args: { defaultSelected: true } })

export const Small = meta.story({ args: { size: "sm" } })

export const Disabled = meta.story({ args: { isDisabled: true } })

export const WithLabel = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="switch-focus" />
      <Label htmlFor="switch-focus">Focus mode</Label>
    </div>
  ),
})
