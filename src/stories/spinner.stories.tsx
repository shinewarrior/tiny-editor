import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const meta = preview.meta({
  title: "UI/Spinner",
  component: Spinner,
})

export const Default = meta.story()

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
})

export const InButton = meta.story({
  render: () => (
    <Button isDisabled>
      <Spinner data-icon="inline-start" />
      Saving…
    </Button>
  ),
})
