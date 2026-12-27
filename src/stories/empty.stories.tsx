import preview from "../../.storybook/preview"
import { FilePlusIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

const meta = preview.meta({
  title: "UI/Empty",
  component: Empty,
})

export const Default = meta.story({
  args: {
    className: "w-96 border",
    children: (
      <>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FilePlusIcon />
          </EmptyMedia>
          <EmptyTitle>No documents yet</EmptyTitle>
          <EmptyDescription>
            Create your first document to get started.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>New document</Button>
        </EmptyContent>
      </>
    ),
  },
  argTypes: { children: { control: false } },
})
