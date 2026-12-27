import preview from "../../.storybook/preview"
import {
  MinusIcon,
  PlusIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"

const meta = preview.meta({
  title: "UI/Button Group",
  component: ButtonGroup,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
})

export const Default = meta.story({
  args: {
    "aria-label": "Text formatting",
    children: (
      <>
        <Button variant="outline" size="icon" aria-label="Bold">
          <TextBIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Italic">
          <TextItalicIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Underline">
          <TextUnderlineIcon />
        </Button>
      </>
    ),
  },
})

export const Vertical = meta.story({
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  ),
})

export const WithSeparator = meta.story({
  render: () => (
    <ButtonGroup aria-label="Clipboard">
      <Button variant="secondary">Copy</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Paste</Button>
    </ButtonGroup>
  ),
})

export const WithText = meta.story({
  render: () => (
    <ButtonGroup aria-label="Zoom level">
      <ButtonGroupText>100%</ButtonGroupText>
      <Button variant="outline">Reset</Button>
    </ButtonGroup>
  ),
})
