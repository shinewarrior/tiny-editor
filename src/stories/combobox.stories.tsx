import preview from "../../.storybook/preview"
import { screen } from "storybook/test"

import {
  Combobox,
  ComboboxChip,
  ComboboxChipList,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  useComboboxAnchor,
} from "@/components/ui/combobox"

type Language = { id: string; name: string }

const languages: Language[] = [
  { id: "css", name: "CSS" },
  { id: "html", name: "HTML" },
  { id: "javascript", name: "JavaScript" },
  { id: "python", name: "Python" },
  { id: "typescript", name: "TypeScript" },
]

const list = (
  <ComboboxList<Language>
    renderEmptyState={() => (
      <ComboboxEmpty className="flex">No languages found.</ComboboxEmpty>
    )}
  >
    {(item) => <ComboboxItem>{item.name}</ComboboxItem>}
  </ComboboxList>
)

function MultipleCombobox() {
  const anchor = useComboboxAnchor()

  return (
    <Combobox
      aria-label="Languages"
      selectionMode="multiple"
      defaultItems={languages}
      defaultValue={["css", "typescript"]}
      allowsEmptyCollection
    >
      <div ref={anchor} className="w-80">
        <ComboboxChips>
          <ComboboxChipList<Language> aria-label="Selected languages">
            {(item) => (
              <ComboboxChip textValue={item.name}>{item.name}</ComboboxChip>
            )}
          </ComboboxChipList>
          <ComboboxChipsInput placeholder="Add…" />
        </ComboboxChips>
      </div>
      <ComboboxContent anchor={anchor}>{list}</ComboboxContent>
    </Combobox>
  )
}

const meta = preview.meta({
  title: "UI/Combobox",
  component: Combobox,
})

export const Default = meta.story({
  render: () => (
    <Combobox
      aria-label="Language"
      defaultItems={languages}
      allowsEmptyCollection
    >
      <ComboboxInput placeholder="Choose a language" className="w-64" />
      <ComboboxContent>{list}</ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "script")
    await screen.findByRole("option", { name: "TypeScript" })
  },
})

export const WithClear = meta.story({
  render: () => (
    <Combobox
      aria-label="Language"
      defaultItems={languages}
      defaultValue="python"
    >
      <ComboboxInput showClear className="w-64" />
      <ComboboxContent>{list}</ComboboxContent>
    </Combobox>
  ),
})

export const Multiple = meta.story({ render: () => <MultipleCombobox /> })
