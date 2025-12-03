"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { energyConsumptionData, energyChartConfig } from "@/lib/data"

export function EnergyBreakdownChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Energy Consumption Breakdown</CardTitle>
        <CardDescription>January - July 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={energyChartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={energyConsumptionData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="electricity" fill="var(--color-electricity)" radius={4} />
            <Bar dataKey="solar" fill="var(--color-solar)" radius={4} />
            <Bar dataKey="fuelwood" fill="var(--color-fuelwood)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
