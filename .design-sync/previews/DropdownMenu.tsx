// Storybook opens or fills this component in play(); see ../lib/story.tsx.
import * as S from "@ds-stories/src/stories/dropdown-menu.stories"
import { story } from "../lib/story"

export const Default = story(S, "Default")
export const SingleSelection = story(S, "SingleSelection")
export const MultipleSelection = story(S, "MultipleSelection")
