import preview from "../../.storybook/preview"
import {
  FileTextIcon,
  MagnifyingGlassIcon,
  WarningIcon,
} from "@phosphor-icons/react"

import { Spinner } from "@/components/ui/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

const meta = preview.meta({
  title: "UI/Trace",
  component: Trace,
})

export const Default = meta.story({
  render: () => (
    <Trace className="w-96">
      <TraceLine>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>Read meeting-notes.md</TraceTitle>
        <TraceDescription>42 lines</TraceDescription>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <WarningIcon />
        </TraceIcon>
        <TraceTitle>Could not open draft.md</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Writing summary</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <MagnifyingGlassIcon />
        </TraceIcon>
        <TraceTitle>Check references</TraceTitle>
      </TraceLine>
    </Trace>
  ),
})

export const WithDetails = meta.story({
  render: () => (
    <Trace className="w-96">
      <TraceCollapsible defaultExpanded>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <MagnifyingGlassIcon />
            </TraceIcon>
            <TraceTitle>Searched the workspace</TraceTitle>
            <TraceDescription>3 results</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="text-sm">
          Found matches in Roadmap, Ideas and Meeting notes.
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
})
