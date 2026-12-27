import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const meta = preview.meta({
  title: "UI/Select",
  component: Select,
})

const formats = (
  <SelectGroup>
    <SelectItem id="md">Markdown</SelectItem>
    <SelectItem id="html">HTML</SelectItem>
    <SelectItem id="pdf">PDF</SelectItem>
  </SelectGroup>
)

export const Default = meta.story({
  render: () => (
    <Select aria-label="Export format" placeholder="Choose a format">
      <SelectTrigger className="w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>{formats}</SelectContent>
    </Select>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"))
    await screen.findByRole("listbox")
  },
})

export const Grouped = meta.story({
  render: () => (
    <Select aria-label="Font" defaultValue="plex">
      <SelectTrigger className="w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sans serif</SelectLabel>
          <SelectItem id="plex">IBM Plex Sans</SelectItem>
          <SelectItem id="source">Source Sans 3</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Monospace</SelectLabel>
          <SelectItem id="consolas">Consolas</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
})

export const Multiple = meta.story({
  render: () => (
    <Select
      aria-label="Export formats"
      selectionMode="multiple"
      defaultValue={["md", "pdf"]}
    >
      <SelectTrigger className="w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>{formats}</SelectContent>
    </Select>
  ),
})

export const Small = meta.story({
  render: () => (
    <Select aria-label="Export format" defaultValue="md">
      <SelectTrigger size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>{formats}</SelectContent>
    </Select>
  ),
})

export const Disabled = meta.story({
  render: () => (
    <Select aria-label="Export format" placeholder="Choose a format" isDisabled>
      <SelectTrigger className="w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>{formats}</SelectContent>
    </Select>
  ),
})
