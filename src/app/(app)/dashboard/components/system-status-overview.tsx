import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { systemStatuses } from "@/lib/data"

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" } = {
    online: "default",
    offline: "secondary",
    error: "destructive"
};

export function SystemStatusOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Integration Status</CardTitle>
        <CardDescription>Live status of connected data systems.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>System</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Last Sync</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {systemStatuses.map((system) => (
              <TableRow key={system.name}>
                <TableCell className="font-medium">{system.name}</TableCell>
                <TableCell>
                  <Badge variant={statusVariantMap[system.status] || 'secondary'}>
                    <span className="capitalize">{system.status}</span>
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground text-xs">{system.lastSync}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
