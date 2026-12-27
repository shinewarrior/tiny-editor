import preview from "../../.storybook/preview"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const meta = preview.meta({
  title: "UI/Resizable",
  component: ResizablePanelGroup,
})

export const Horizontal = meta.story({
  render: () => (
    <div className="h-56 w-lg overflow-hidden rounded-lg border text-sm">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="30%" minSize="20%">
          <div className="flex h-full items-center justify-center">Outline</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize outline" />
        <ResizablePanel defaultSize="70%">
          <div className="flex h-full items-center justify-center">Editor</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <div className="h-72 w-96 overflow-hidden rounded-lg border text-sm">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize="70%">
          <div className="flex h-full items-center justify-center">Editor</div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize console" />
        <ResizablePanel defaultSize="30%" minSize="20%">
          <div className="flex h-full items-center justify-center">Console</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
})
