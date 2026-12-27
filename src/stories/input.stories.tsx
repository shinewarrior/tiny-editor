import preview from "../../.storybook/preview"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = preview.meta({
  title: "UI/Input",
  component: Input,
  args: { "aria-label": "Title", placeholder: "Untitled", className: "w-72" },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "file"],
    },
    disabled: { control: "boolean" },
  },
})

export const Default = meta.story()

export const WithLabel = meta.story({
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="input-email">Email</Label>
      <Input id="input-email" type="email" placeholder="you@example.com" />
    </div>
  ),
})

export const File = meta.story({
  args: { "aria-label": "Upload", type: "file" },
})

export const Invalid = meta.story({
  args: { "aria-invalid": true, defaultValue: "Not a valid title" },
})

export const Disabled = meta.story({ args: { disabled: true } })
