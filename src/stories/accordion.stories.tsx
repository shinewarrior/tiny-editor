import preview from "../../.storybook/preview"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const items = [
  {
    id: "save",
    title: "Are my documents saved?",
    content: "Yes. Every change is saved as you type.",
  },
  {
    id: "export",
    title: "Which formats can I export?",
    content: "Markdown, HTML and PDF.",
  },
  {
    id: "offline",
    title: "Does it work offline?",
    content: "Yes. Changes sync when you are back online.",
  },
]

const meta = preview.meta({
  title: "UI/Accordion",
  component: Accordion,
  args: {
    className: "w-96",
    defaultExpandedKeys: ["save"],
    children: items.map((item) => (
      <AccordionItem key={item.id} id={item.id}>
        <AccordionTrigger>{item.title}</AccordionTrigger>
        <AccordionContent>{item.content}</AccordionContent>
      </AccordionItem>
    )),
  },
  argTypes: {
    allowsMultipleExpanded: { control: "boolean" },
    isDisabled: { control: "boolean" },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Multiple = meta.story({
  args: {
    allowsMultipleExpanded: true,
    defaultExpandedKeys: ["save", "export"],
  },
})

export const Disabled = meta.story({ args: { isDisabled: true } })
