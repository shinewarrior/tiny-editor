import preview from "../../.storybook/preview"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

const meta = preview.meta({
  title: "UI/Native Select",
  component: NativeSelect,
  args: {
    "aria-label": "Export format",
    children: (
      <>
        <NativeSelectOption value="md">Markdown</NativeSelectOption>
        <NativeSelectOption value="html">HTML</NativeSelectOption>
        <NativeSelectOption value="pdf">PDF</NativeSelectOption>
      </>
    ),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "default"] },
    disabled: { control: "boolean" },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Small = meta.story({ args: { size: "sm" } })

export const Grouped = meta.story({
  render: () => (
    <NativeSelect aria-label="Font">
      <NativeSelectOptGroup label="Sans serif">
        <NativeSelectOption value="plex">IBM Plex Sans</NativeSelectOption>
        <NativeSelectOption value="source">Source Sans 3</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Monospace">
        <NativeSelectOption value="consolas">Consolas</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
})

export const Invalid = meta.story({ args: { "aria-invalid": true } })

export const Disabled = meta.story({ args: { disabled: true } })
