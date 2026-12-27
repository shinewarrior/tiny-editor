import preview from "../../.storybook/preview"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

const code = `export function countWords(text: string) {
  const words = text.trim().split(/\\s+/)

  return words[0] === "" ? 0 : words.length
}
`

function HighlightedCode() {
  const lines = useHighlightedCode(code, "ts")

  return (
    <CodeBlockContent lineNumbers>
      {lines.map((line, index) => (
        <CodeBlockLine key={index}>{line}</CodeBlockLine>
      ))}
    </CodeBlockContent>
  )
}

const meta = preview.meta({
  title: "UI/Code Block",
  component: CodeBlock,
  args: { className: "w-xl" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "destructive"] },
    size: { control: "inline-radio", options: ["sm", "default"] },
    children: { control: false },
  },
})

export const Default = meta.story({
  args: {
    children: (
      <>
        <CodeBlockHeader>
          <CodeBlockTitle>count-words.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{code}</CodeBlockContent>
      </>
    ),
  },
})

export const Highlighted = meta.story({
  args: { children: <HighlightedCode /> },
})

export const Diff = meta.story({
  args: {
    children: (
      <CodeBlockContent lineNumbers>
        <CodeBlockLine>{"const saved = await save(doc)"}</CodeBlockLine>
        <CodeBlockLine variant="removed">{"console.log(saved)"}</CodeBlockLine>
        <CodeBlockLine variant="added">{'toast("Saved")'}</CodeBlockLine>
        <CodeBlockLine variant="highlighted">{"return saved"}</CodeBlockLine>
      </CodeBlockContent>
    ),
  },
})

export const Destructive = meta.story({
  args: {
    variant: "destructive",
    children: (
      <>
        <CodeBlockContent wrap>
          TypeError: Cannot read properties of undefined (reading 'length')
        </CodeBlockContent>
        <CodeBlockFooter>Exited with code 1</CodeBlockFooter>
      </>
    ),
  },
})
