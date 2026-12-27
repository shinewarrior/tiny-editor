import preview from "../../.storybook/preview"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = preview.meta({
  title: "UI/Label",
  component: Label,
  args: { children: "Document name" },
})

export const Default = meta.story()

export const WithInput = meta.story({
  render: () => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="label-name">Document name</Label>
      <Input id="label-name" placeholder="Untitled" />
    </div>
  ),
})

export const WithCheckbox = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-spellcheck" />
      <Label htmlFor="label-spellcheck">Check spelling</Label>
    </div>
  ),
})
