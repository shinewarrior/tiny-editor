import preview from "../../.storybook/preview"
import { AspectRatio } from "@/components/ui/aspect-ratio"

import { placeholderImage } from "./placeholder"

const meta = preview.meta({
  title: "UI/Aspect Ratio",
  component: AspectRatio,
  args: {
    ratio: 16 / 9,
    className: "w-80 overflow-hidden rounded-lg bg-muted",
    children: (
      <img src={placeholderImage} alt="" className="size-full object-cover" />
    ),
  },
  argTypes: { children: { control: false } },
})

export const Widescreen = meta.story()

export const Square = meta.story({ args: { ratio: 1 } })
