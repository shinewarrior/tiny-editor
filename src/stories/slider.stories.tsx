import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import { Slider } from "@/components/ui/slider"

const meta = preview.meta({
  title: "UI/Slider",
  component: Slider,
  args: {
    "aria-label": "Font size",
    defaultValue: 40,
    className: "w-72",
    onChange: fn(),
  },
  argTypes: { isDisabled: { control: "boolean" } },
})

export const Default = meta.story()

export const Range = meta.story({
  args: { "aria-label": "Page range", defaultValue: [20, 70] },
})

export const Steps = meta.story({
  args: { minValue: 0, maxValue: 100, step: 25, defaultValue: 50 },
})

export const Vertical = meta.story({
  args: { orientation: "vertical", className: "h-48" },
})

export const Disabled = meta.story({ args: { isDisabled: true } })
