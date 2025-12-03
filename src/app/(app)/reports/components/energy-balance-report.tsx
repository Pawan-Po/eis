"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"

export function EnergyBalanceReport() {
    const totalConsumption = energyConsumptionData.reduce((acc, curr) => {
        acc.electricity += curr.electricity;
        acc.solar += curr.solar;
        acc.fuelwood += curr.fuelwood;
        return acc;
    }, { electricity: 0, solar: 0, fuelwood: 0 });

    const tableData = [
        { source: 'Electricity', consumption: totalConsumption.electricity.toLocaleString(), unit: 'MWh' },
        { source: 'Solar', consumption: totalConsumption.solar.toLocaleString(), unit: 'MWh' },
        { source: 'Fuelwood', consumption: totalConsumption.fuelwood.toLocaleString(), unit: 'Tons' },
    ];
    
  return (
    <Card>
      <CardHeader>
        <CardTitle>Energy Balance Report</CardTitle>
        <CardDescription>An overview of energy consumption by source for the current year.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div>
            <h3 className="font-semibold mb-4">Consumption Trend</h3>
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
        </div>
        <div>
            <h3 className="font-semibold mb-4">Total Consumption Summary</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Energy Source</TableHead>
                        <TableHead>Total Consumption</TableHead>
                        <TableHead>Unit</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tableData.map((row) => (
                        <TableRow key={row.source}>
                            <TableCell className="font-medium">{row.source}</TableCell>
                            <TableCell>{row.consumption}</TableCell>
                            <TableCell>{row.unit}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  )
}
