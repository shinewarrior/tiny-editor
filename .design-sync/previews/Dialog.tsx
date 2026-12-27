// Storybook opens or fills this component in play(); see ../lib/story.tsx.
import * as S from "@ds-stories/src/stories/dialog.stories"
import { story } from "../lib/story"

export const Default = story(S, "Default")
export const WithoutCloseButton = story(S, "WithoutCloseButton")
