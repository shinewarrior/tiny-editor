import preview from "../../.storybook/preview"
import { fn } from "storybook/test"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"

const onSubmit = fn()

const meta = preview.meta({
  title: "UI/Questionnaire",
  component: Questionnaire,
  args: {
    className: "w-md",
    onSubmit: (event) => {
      event.preventDefault()
      onSubmit(Object.fromEntries(new FormData(event.currentTarget)))
    },
    children: (
      <>
        <QuestionnaireProgress />
        <QuestionnaireItem name="kind" required>
          <QuestionnaireTitle>What are you writing?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="article">
              Article
              <QuestionnaireChoiceDescription>
                A blog post or essay
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="docs">
              Documentation
              <QuestionnaireChoiceDescription>
                Guides and reference
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>Choose one to continue.</QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireItem name="tools" multiple>
          <QuestionnaireTitle>Which tools do you need?</QuestionnaireTitle>
          <QuestionnaireDescription>Choose any.</QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tables">Tables</QuestionnaireChoice>
            <QuestionnaireChoice value="code">Code blocks</QuestionnaireChoice>
            <QuestionnaireChoice value="charts">Charts</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireItem name="title">
          <QuestionnaireTitle>What is it called?</QuestionnaireTitle>
          <QuestionnaireInput aria-label="Title" placeholder="Untitled" />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </>
    ),
  },
  argTypes: {
    shortcuts: { control: "inline-radio", options: ["letters", "numbers"] },
    children: { control: false },
  },
})

export const Default = meta.story()

export const WithShortcuts = meta.story({ args: { shortcuts: "letters" } })
