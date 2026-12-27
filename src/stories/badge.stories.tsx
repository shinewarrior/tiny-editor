import preview from "../../.storybook/preview"
import { CheckIcon } from "@phosphor-icons/react"

import { Badge } from "@/components/ui/badge"

const meta = preview.meta({
  title: "UI/Badge",
  component: Badge,
  args: { children: "Badge" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
    },
  },
})

export const Default = meta.story()

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
})

export const WithIcon = meta.story({
  render: () => (
    <Badge variant="secondary">
      <CheckIcon data-icon="inline-start" />
      Saved
    </Badge>
  ),
})

export const AsLink = meta.story({
  render: () => (
    <Badge
      variant="outline"
      render={(props) => (
        <a href="#" {...props}>
          View changelog
        </a>
      )}
    />
  ),
})
