"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
} from "@/components/ui/chart"
import { ghgEmissionsData, ghgChartConfig } from "@/lib/data"

export function GhgEmissionsTrend() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>GHG Emissions Trend</CardTitle>
        <CardDescription>Annual GHG emissions from 2018-2023</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={ghgChartConfig} className="min-h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={ghgEmissionsData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="year"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `${value} kt`}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="emissions"
              type="monotone"
              stroke="var(--color-emissions)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
