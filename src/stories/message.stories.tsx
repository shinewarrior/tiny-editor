import preview from "../../.storybook/preview"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

const meta = preview.meta({
  title: "UI/Message",
  component: Message,
  args: {
    className: "w-96",
    children: (
      <>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Ada</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>Can you review the intro?</BubbleContent>
          </Bubble>
          <MessageFooter>10:24</MessageFooter>
        </MessageContent>
      </>
    ),
  },
  argTypes: {
    align: { control: "inline-radio", options: ["start", "end"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const AlignedToEnd = meta.story({ args: { align: "end" } })

export const Conversation = meta.story({
  render: () => (
    <MessageGroup className="w-96">
      <Message>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>Can you review the intro?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>Sure, give me ten minutes.</BubbleContent>
          </Bubble>
          <MessageFooter>Read</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})
