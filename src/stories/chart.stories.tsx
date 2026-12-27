import preview from "../../.storybook/preview"
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const data = [
  { day: "Mon", written: 820, deleted: 210 },
  { day: "Tue", written: 1240, deleted: 380 },
  { day: "Wed", written: 460, deleted: 120 },
  { day: "Thu", written: 980, deleted: 540 },
  { day: "Fri", written: 1510, deleted: 290 },
]

const config = {
  written: { label: "Words written", color: "var(--primary)" },
  deleted: { label: "Words deleted", color: "var(--chart-2)" },
} satisfies ChartConfig

const meta = preview.meta({
  title: "UI/Chart",
  component: ChartContainer,
})

export const Bars = meta.story({
  render: () => (
    <ChartContainer config={config} className="h-72 w-lg">
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="written" fill="var(--color-written)" radius={4} />
        <Bar dataKey="deleted" fill="var(--color-deleted)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})

export const Lines = meta.story({
  render: () => (
    <ChartContainer config={config} className="h-72 w-lg">
      <LineChart data={data} margin={{ left: 16, right: 16 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="written"
          stroke="var(--color-written)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="deleted"
          stroke="var(--color-deleted)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
})
