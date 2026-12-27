import preview from "../../.storybook/preview"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = preview.meta({
  title: "UI/Tabs",
  component: Tabs,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    children: { control: false },
  },
})

const panels = (
  <>
    <TabsContent id="write">Write your document here.</TabsContent>
    <TabsContent id="preview">See how it will look.</TabsContent>
    <TabsContent id="history">Browse earlier versions.</TabsContent>
  </>
)

export const Default = meta.story({
  args: {
    className: "w-96",
    children: (
      <>
        <TabsList aria-label="Document views">
          <TabsTrigger id="write">Write</TabsTrigger>
          <TabsTrigger id="preview">Preview</TabsTrigger>
          <TabsTrigger id="history">History</TabsTrigger>
        </TabsList>
        {panels}
      </>
    ),
  },
})

export const Line = meta.story({
  render: () => (
    <Tabs className="w-96">
      <TabsList variant="line" aria-label="Document views">
        <TabsTrigger id="write">Write</TabsTrigger>
        <TabsTrigger id="preview">Preview</TabsTrigger>
        <TabsTrigger id="history">History</TabsTrigger>
      </TabsList>
      {panels}
    </Tabs>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <Tabs orientation="vertical" className="w-96">
      <TabsList aria-label="Document views">
        <TabsTrigger id="write">Write</TabsTrigger>
        <TabsTrigger id="preview">Preview</TabsTrigger>
        <TabsTrigger id="history" isDisabled>
          History
        </TabsTrigger>
      </TabsList>
      {panels}
    </Tabs>
  ),
})
