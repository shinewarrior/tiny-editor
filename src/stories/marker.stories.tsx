import preview from "../../.storybook/preview"
import { GitBranchIcon } from "@phosphor-icons/react"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

const meta = preview.meta({
  title: "UI/Marker",
  component: Marker,
  args: {
    className: "w-96",
    children: (
      <>
        <MarkerIcon>
          <GitBranchIcon />
        </MarkerIcon>
        <MarkerContent>Ada created a new version</MarkerContent>
      </>
    ),
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "separator", "border"],
    },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Separator = meta.story({
  args: {
    variant: "separator",
    children: <MarkerContent>Yesterday</MarkerContent>,
  },
})

export const Border = meta.story({ args: { variant: "border" } })
