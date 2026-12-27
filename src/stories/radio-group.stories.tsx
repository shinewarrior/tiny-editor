import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const meta = preview.meta({
  title: "UI/Radio Group",
  component: RadioGroup,
  args: {
    "aria-label": "Line spacing",
    defaultValue: "comfortable",
    onChange: fn(),
    children: (
      <>
        {["Compact", "Comfortable", "Spacious"].map((label) => {
          const value = label.toLowerCase()

          return (
            <div key={value} className="flex items-center gap-2">
              <RadioGroupItem value={value} id={`spacing-${value}`} />
              <Label htmlFor={`spacing-${value}`}>{label}</Label>
            </div>
          )
        })}
      </>
    ),
  },
  argTypes: {
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Invalid = meta.story({ args: { isInvalid: true } })

export const Disabled = meta.story({ args: { isDisabled: true } })
