import preview from "../../.storybook/preview"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

const meta = preview.meta({
  title: "UI/Kbd",
  component: Kbd,
  args: { children: "Esc" },
})

export const Default = meta.story()

export const Group = meta.story({
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  ),
})
