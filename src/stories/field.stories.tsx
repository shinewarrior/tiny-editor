import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

const meta = preview.meta({
  title: "UI/Field",
  component: Field,
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["vertical", "horizontal", "responsive"],
    },
  },
})

export const Default = meta.story({
  args: {
    className: "w-80",
    children: (
      <>
        <FieldLabel htmlFor="field-name">Document name</FieldLabel>
        <Input id="field-name" placeholder="Untitled" />
        <FieldDescription>Shown in the sidebar and in exports.</FieldDescription>
      </>
    ),
  },
})

export const Horizontal = meta.story({
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="field-focus">Focus mode</FieldLabel>
        <FieldDescription>Hide everything but the text.</FieldDescription>
      </FieldContent>
      <Switch id="field-focus" />
    </Field>
  ),
})

export const Invalid = meta.story({
  render: () => (
    <Field data-invalid className="w-80">
      <FieldLabel htmlFor="field-email">Email</FieldLabel>
      <Input id="field-email" defaultValue="not-an-email" aria-invalid />
      <FieldError
        errors={[
          { message: "Enter a valid email address." },
          { message: "Use your work address." },
        ]}
      />
    </Field>
  ),
})

export const Form = meta.story({
  render: () => (
    <form className="w-96" onSubmit={(event) => event.preventDefault()}>
      <FieldSet>
        <FieldLegend>Publish</FieldLegend>
        <FieldDescription>Choose how readers find this page.</FieldDescription>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-slug">Slug</FieldLabel>
            <Input id="field-slug" placeholder="my-first-post" />
          </Field>
          <FieldSeparator>Visibility</FieldSeparator>
          <Field orientation="horizontal">
            <Checkbox id="field-index" defaultSelected />
            <FieldLabel htmlFor="field-index">Allow search engines</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Publish</Button>
            <Button variant="outline">Cancel</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  ),
})
