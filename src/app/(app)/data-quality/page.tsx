import { PageHeader } from "@/app/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { dataQualityStats, anomalyData } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

const severityVariant: { [key: string]: "destructive" | "default" | "secondary" } = {
    High: "destructive",
    Medium: "default",
    Low: "secondary",
  };
  
export default function DataQualityPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Data Quality & Validation"
                description="Monitor data completeness, accuracy, and resolve anomalies."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {dataQualityStats.map(stat => (
                    <Card key={stat.name}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}{stat.metric}</div>
                            {stat.metric === '%' && <Progress value={stat.value} className="mt-2 h-2" />}
                        </CardContent>
                    </Card>
                ))}
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Data Anomaly Log</CardTitle>
                    <CardDescription>Anomalies detected by the validation engine.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Severity</TableHead>
                                <TableHead>Details</TableHead>
                                <TableHead>Reported</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {anomalyData.map(anomaly => (
                                <TableRow key={anomaly.id}>
                                    <TableCell className="font-mono text-xs">{anomaly.id}</TableCell>
                                    <TableCell>{anomaly.type}</TableCell>
                                    <TableCell>
                                        <Badge variant={severityVariant[anomaly.severity]}>{anomaly.severity}</Badge>
                                    </TableCell>
                                    <TableCell>{anomaly.details}</TableCell>
                                    <TableCell className="text-muted-foreground">{anomaly.reported}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
