import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { dataQualityStats } from "@/lib/data"
import { CheckCircle, AlertTriangle, Clock } from "lucide-react"

const icons = {
    Completeness: CheckCircle,
    Accuracy: CheckCircle,
    Timeliness: Clock,
    Anomalies: AlertTriangle,
}

export function DataValidationSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Quality Overview</CardTitle>
        <CardDescription>Summary of data completeness and accuracy.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {dataQualityStats.map((stat, index) => {
            const Icon = icons[stat.name as keyof typeof icons] || AlertTriangle;
            const isProgress = stat.metric === '%';
            return (
                <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                           <Icon className="h-4 w-4" />
                           {stat.name}
                        </span>
                        <span className="text-sm font-semibold">
                            {stat.value}{stat.metric}
                        </span>
                    </div>
                    {isProgress && <Progress value={stat.value} aria-label={`${stat.name} at ${stat.value}%`} />}
                </div>
            )
        })}
      </CardContent>
    </Card>
  )
}
