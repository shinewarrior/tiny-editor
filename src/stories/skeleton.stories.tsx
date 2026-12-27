import preview from "../../.storybook/preview"
import { Skeleton } from "@/components/ui/skeleton"

const meta = preview.meta({
  title: "UI/Skeleton",
  component: Skeleton,
  args: { className: "h-4 w-64" },
})

export const Default = meta.story()

export const Profile = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  ),
})
