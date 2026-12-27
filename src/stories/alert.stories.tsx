import preview from "../../.storybook/preview"
import { InfoIcon, WarningIcon } from "@phosphor-icons/react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

const meta = preview.meta({
  title: "UI/Alert",
  component: Alert,
  args: {
    className: "w-96",
    children: (
      <>
        <InfoIcon />
        <AlertTitle>You are viewing an old version</AlertTitle>
        <AlertDescription>Restore it to make changes.</AlertDescription>
      </>
    ),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "destructive"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Destructive = meta.story({
  args: {
    variant: "destructive",
    children: (
      <>
        <WarningIcon />
        <AlertTitle>Could not save</AlertTitle>
        <AlertDescription>Check your connection and try again.</AlertDescription>
      </>
    ),
  },
})

export const WithAction = meta.story({
  render: () => (
    <Alert className="w-96">
      <InfoIcon />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>Reload to get the latest version.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  ),
})
