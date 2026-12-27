import preview from "../../.storybook/preview"
import {
  ArrowUpIcon,
  CopyIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"

const meta = preview.meta({
  title: "UI/Input Group",
  component: InputGroup,
})

export const Default = meta.story({
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput aria-label="Search" placeholder="Search documents…" />
      <InputGroupAddon>
        <MagnifyingGlassIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupText>12 results</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
})

export const WithButton = meta.story({
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput
        aria-label="Share link"
        defaultValue="https://example.com/d/42"
        readOnly
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Copy link">
          <CopyIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
})

export const WithTextarea = meta.story({
  render: () => (
    <InputGroup className="w-96">
      <InputGroupTextarea aria-label="Message" placeholder="Ask anything…" />
      <InputGroupAddon align="block-end">
        <InputGroupText>0 / 500</InputGroupText>
        <InputGroupButton
          variant="default"
          size="icon-xs"
          className="ml-auto rounded-full"
          aria-label="Send"
        >
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
})
