import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import { Calendar, RangeCalendar } from "@/components/ui/calendar"

const meta = preview.meta({
  title: "UI/Calendar",
  component: Calendar,
  args: {
    "aria-label": "Publish date",
    className: "rounded-lg border",
    onChange: fn(),
  },
  argTypes: {
    captionLayout: { control: "inline-radio", options: ["label", "dropdown"] },
    numberOfMonths: { control: { type: "number", min: 1, max: 3 } },
    isDisabled: { control: "boolean" },
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("15"))
  },
})

export const Dropdowns = meta.story({ args: { captionLayout: "dropdown" } })

export const TwoMonths = meta.story({ args: { numberOfMonths: 2 } })

export const WeekendsUnavailable = meta.story({
  args: {
    isDateUnavailable: (date) => [0, 6].includes(date.toDate("UTC").getUTCDay()),
  },
})

export const Range = meta.story({
  render: () => (
    <RangeCalendar aria-label="Date range" className="rounded-lg border" />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("10"))
    await userEvent.click(canvas.getByText("18"))
  },
})

export const Disabled = meta.story({ args: { isDisabled: true } })
