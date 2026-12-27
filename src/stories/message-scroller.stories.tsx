import preview from "../../.storybook/preview"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const messages = Array.from({ length: 16 }, (_, index) => ({
  id: `message-${index}`,
  fromUser: index % 2 === 0,
  text:
    index % 2 === 0
      ? `Question ${index / 2 + 1}: how does this section read?`
      : "It reads well. I would shorten the first paragraph and move the example up.",
}))

const meta = preview.meta({
  title: "UI/Message Scroller",
  component: MessageScroller,
})

export const Default = meta.story({
  render: () => (
    <div className="h-96 w-md overflow-hidden rounded-lg border">
      <MessageScrollerProvider defaultScrollPosition="start">
        <MessageScroller>
          <MessageScrollerViewport aria-label="Conversation">
            <MessageScrollerContent className="p-4">
              {messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.fromUser}
                >
                  <Message align={message.fromUser ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        align={message.fromUser ? "end" : "start"}
                        variant={message.fromUser ? "default" : "muted"}
                      >
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  ),
})
