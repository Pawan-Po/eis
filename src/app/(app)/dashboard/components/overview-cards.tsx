import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, Leaf, Sun, Zap } from "lucide-react";

const overviewData = [
  {
    title: "Total Consumption",
    value: "1.2M",
    unit: "GWh",
    icon: Zap,
    change: "+20.1% from last month",
    iconBg: "bg-blue-100 dark:bg-blue-900",
    iconColor: "text-blue-500",
  },
  {
    title: "Renewable Share",
    value: "85.6%",
    unit: "",
    icon: Leaf,
    change: "+2.5% from last year",
    iconBg: "bg-green-100 dark:bg-green-900",
    iconColor: "text-green-500",
  },
  {
    title: "GHG Emissions",
    value: "450",
    unit: "kt CO2eq",
    icon: Droplets,
    change: "-5.2% from last quarter",
    iconBg: "bg-gray-100 dark:bg-gray-700",
    iconColor: "text-gray-500",
  },
  {
    title: "Solar Generation",
    value: "32.5",
    unit: "GWh",
    icon: Sun,
    change: "+12% this month",
    iconBg: "bg-yellow-100 dark:bg-yellow-900",
    iconColor: "text-yellow-500",
  },
];

export function OverviewCards() {
  return (
    <>
      {overviewData.map((item, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <div className={`p-2 rounded-full ${item.iconBg}`}>
                <item.icon className={`h-4 w-4 ${item.iconColor}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {item.value}
              {item.unit && <span className="text-sm font-normal text-muted-foreground ml-1">{item.unit}</span>}
            </div>
            <p className="text-xs text-muted-foreground">{item.change}</p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
