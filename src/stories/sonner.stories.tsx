import preview from "../../.storybook/preview"
import { screen } from "storybook/test"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

const meta = preview.meta({
  title: "UI/Sonner",
  component: Toaster,
  argTypes: {
    position: {
      control: "select",
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ],
    },
    richColors: { control: "boolean" },
    closeButton: { control: "boolean" },
  },
  // The app theme comes from next-themes, which Storybook does not mount.
  render: (args, { globals }) => (
    <>
      <Toaster {...args} theme={globals.theme} />
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onPress={() =>
            toast("Document saved", {
              description: "All changes are up to date.",
              action: { label: "Undo", onClick: () => {} },
            })
          }
        >
          Default
        </Button>
        <Button variant="outline" onPress={() => toast.success("Published")}>
          Success
        </Button>
        <Button variant="outline" onPress={() => toast.info("New version")}>
          Info
        </Button>
        <Button variant="outline" onPress={() => toast.warning("Offline")}>
          Warning
        </Button>
        <Button variant="outline" onPress={() => toast.error("Could not save")}>
          Error
        </Button>
        <Button variant="outline" onPress={() => toast.loading("Exporting…")}>
          Loading
        </Button>
      </div>
    </>
  ),
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Default" }))
    await screen.findByText("Document saved")
  },
})
