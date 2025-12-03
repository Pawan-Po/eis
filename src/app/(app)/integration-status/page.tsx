import { PageHeader } from "@/app/components/page-header";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { systemStatuses } from "@/lib/data";
import { CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const statusInfo = {
    online: {
        icon: CheckCircle2,
        color: 'text-green-500',
        description: 'Operational'
    },
    offline: {
        icon: XCircle,
        color: 'text-gray-500',
        description: 'Offline'
    },
    error: {
        icon: AlertTriangle,
        color: 'text-red-500',
        description: 'Error'
    }
};

export default function IntegrationStatusPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="System Integration Status"
                description="Monitor the real-time status of all connected data sources."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {systemStatuses.map((system) => {
                    const info = statusInfo[system.status as keyof typeof statusInfo] || statusInfo.offline;
                    const Icon = info.icon;
                    return (
                        <Card key={system.name}>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-xl">{system.name}</CardTitle>
                                    <Icon className={`h-8 w-8 ${info.color}`} />
                                </div>
                                <CardDescription>{info.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Separator className="my-4" />
                                <div className="flex items-center text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4 mr-2"/>
                                    <span>Last sync: {system.lastSync}</span>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button variant="secondary" className="w-full">View Logs</Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
