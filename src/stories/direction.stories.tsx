import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"
import { DirectionProvider, useDirection } from "@/components/ui/direction"
import { Input } from "@/components/ui/input"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination"

function DirectionExample() {
  const direction = useDirection()

  return (
    <div dir={direction} className="grid w-80 gap-3 text-sm">
      <div>
        Current direction: <strong>{direction}</strong>
      </div>
      <div className="flex gap-2">
        <Input aria-label="Name" placeholder="Name" />
        <Button>Save</Button>
      </div>
      <Pagination>
        <PaginationContent>
          {[1, 2, 3].map((page) => (
            <PaginationItem key={page}>
              <PaginationLink href="#" isActive={page === 1}>
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
        </PaginationContent>
      </Pagination>
    </div>
  )
}

const meta = preview.meta({
  title: "UI/Direction",
  component: DirectionProvider,
  args: { children: <DirectionExample /> },
  argTypes: {
    direction: { control: "inline-radio", options: ["ltr", "rtl"] },
    children: { control: false },
  },
})

export const LeftToRight = meta.story({ args: { direction: "ltr" } })

export const RightToLeft = meta.story({ args: { direction: "rtl" } })
