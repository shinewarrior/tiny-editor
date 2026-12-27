import preview from "../../.storybook/preview"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"

const variants = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const

const meta = preview.meta({
  title: "UI/Bubble",
  component: Bubble,
  args: { children: <BubbleContent>Can you review the intro?</BubbleContent> },
  argTypes: {
    variant: { control: "select", options: variants },
    align: { control: "inline-radio", options: ["start", "end"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Variants = meta.story({
  render: () => (
    <div className="flex w-96 flex-col gap-3">
      {variants.map((variant) => (
        <Bubble key={variant} variant={variant}>
          <BubbleContent className="capitalize">{variant}</BubbleContent>
        </Bubble>
      ))}
    </div>
  ),
})

export const Conversation = meta.story({
  render: () => (
    <BubbleGroup className="w-96">
      <Bubble variant="muted">
        <BubbleContent>Can you review the intro?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Sure, give me ten minutes.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
})

export const WithReactions = meta.story({
  render: () => (
    <Bubble variant="secondary" className="mb-6">
      <BubbleContent>The new draft is ready.</BubbleContent>
      <BubbleReactions>
        <span role="img" aria-label="Thumbs up">
          👍
        </span>
        <span role="img" aria-label="Party">
          🎉
        </span>
      </BubbleReactions>
    </Bubble>
  ),
})
