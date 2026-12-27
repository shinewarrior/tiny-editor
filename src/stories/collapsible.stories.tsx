import preview from "../../.storybook/preview"
import { CaretUpDownIcon } from "@phosphor-icons/react"

import { buttonVariants } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const meta = preview.meta({
  title: "UI/Collapsible",
  component: Collapsible,
  args: {
    className: "w-80",
    children: (
      <>
        <div className="flex items-center justify-between text-sm font-medium">
          3 recent documents
          <CollapsibleTrigger
            aria-label="Toggle recent documents"
            className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
          >
            <CaretUpDownIcon />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <ul className="mt-2 grid gap-2 text-sm">
            <li className="rounded-md border px-3 py-2">Meeting notes</li>
            <li className="rounded-md border px-3 py-2">Roadmap</li>
            <li className="rounded-md border px-3 py-2">Ideas</li>
          </ul>
        </CollapsibleContent>
      </>
    ),
  },
  argTypes: {
    isDisabled: { control: "boolean" },
    children: { control: false },
  },
})

export const Default = meta.story()

export const Expanded = meta.story({ args: { defaultExpanded: true } })
