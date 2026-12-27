// Storybook opens or fills this component in play(); see ../lib/story.tsx.
import * as S from "@ds-stories/src/stories/calendar.stories"
import { story } from "../lib/story"

export const Default = story(S, "Default")
export const Dropdowns = story(S, "Dropdowns")
export const TwoMonths = story(S, "TwoMonths")
export const WeekendsUnavailable = story(S, "WeekendsUnavailable")
export const Range = story(S, "Range")
export const Disabled = story(S, "Disabled")
