import preview from "../../.storybook/preview"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LinkButton } from "@/components/ui/button"
import { HoverCard, HoverCardTrigger } from "@/components/ui/hover-card"

const meta = preview.meta({
  title: "UI/Hover Card",
  component: HoverCard,
})

export const Default = meta.story({
  render: () => (
    <HoverCardTrigger>
      <LinkButton href="#" variant="link">
        @ada
      </LinkButton>
      <HoverCard aria-label="Ada Lovelace" className="flex gap-3">
        <Avatar>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <div className="grid gap-1 text-sm">
          <div className="font-medium">Ada Lovelace</div>
          <div className="text-muted-foreground">Edited 5 minutes ago</div>
        </div>
      </HoverCard>
    </HoverCardTrigger>
  ),
})

export const Open = meta.story({
  // Rendered open so the card can be inspected without hovering.
  tags: ["!autodocs"],
  render: () => (
    <HoverCardTrigger defaultOpen>
      <LinkButton href="#" variant="link">
        @ada
      </LinkButton>
      <HoverCard aria-label="Ada Lovelace" className="text-sm">
        Edited 5 minutes ago
      </HoverCard>
    </HoverCardTrigger>
  ),
})
