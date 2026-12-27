import preview from "../../.storybook/preview"
import {
  FileTextIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Spinner } from "@/components/ui/spinner"

import { placeholderImage } from "./placeholder"

const remove = (
  <AttachmentActions>
    <AttachmentAction aria-label="Remove">
      <XIcon />
    </AttachmentAction>
  </AttachmentActions>
)

const meta = preview.meta({
  title: "UI/Attachment",
  component: Attachment,
  args: {
    children: (
      <>
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>meeting-notes.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
        </AttachmentContent>
        {remove}
      </>
    ),
  },
  argTypes: {
    state: {
      control: "select",
      options: ["idle", "uploading", "processing", "error", "done"],
    },
    size: { control: "inline-radio", options: ["xs", "sm", "default"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const States = meta.story({
  render: () => (
    <div className="grid gap-3">
      <Attachment state="uploading">
        <AttachmentMedia>
          <Spinner />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>draft.docx</AttachmentTitle>
          <AttachmentDescription>Uploading…</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error">
        <AttachmentMedia>
          <WarningIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>recording.wav</AttachmentTitle>
          <AttachmentDescription>File is too large</AttachmentDescription>
        </AttachmentContent>
        {remove}
      </Attachment>
      <Attachment state="done">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>meeting-notes.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 240 KB</AttachmentDescription>
        </AttachmentContent>
        {remove}
      </Attachment>
    </div>
  ),
})

export const Images = meta.story({
  render: () => (
    <AttachmentGroup>
      {["cover.png", "figure-1.png"].map((name) => (
        <Attachment key={name} orientation="vertical">
          <AttachmentMedia variant="image">
            <img src={placeholderImage} alt="" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{name}</AttachmentTitle>
          </AttachmentContent>
        </Attachment>
      ))}
    </AttachmentGroup>
  ),
})
