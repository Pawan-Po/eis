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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"

export function GHGReport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>GHG Inventory Report</CardTitle>
        <CardDescription>IPCC-compliant greenhouse gas emissions inventory.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div>
            <h3 className="font-semibold mb-4">Annual Emissions Trend (CO2eq)</h3>
            <ChartContainer config={ghgChartConfig} className="min-h-[300px] w-full">
            <LineChart
                accessibilityLayer
                data={ghgEmissionsData}
                margin={{ left: 12, right: 12 }}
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
        </div>
        <div>
            <h3 className="font-semibold mb-4">Emissions Data</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Year</TableHead>
                        <TableHead>Emissions (kt CO2eq)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ghgEmissionsData.map((row) => (
                        <TableRow key={row.year}>
                            <TableCell className="font-medium">{row.year}</TableCell>
                            <TableCell>{row.emissions}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  )
}
