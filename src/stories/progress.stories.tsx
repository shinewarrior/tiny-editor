import preview from "../../.storybook/preview"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"

const meta = preview.meta({
  title: "UI/Progress",
  component: Progress,
  args: { "aria-label": "Exporting", value: 60, className: "w-80" },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    isIndeterminate: { control: "boolean" },
  },
})

export const Default = meta.story()

export const WithLabel = meta.story({
  render: ({ value }) => (
    <Progress value={value} className="w-80">
      <ProgressLabel>Exporting</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})
