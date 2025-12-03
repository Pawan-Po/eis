import { PageHeader } from "@/app/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EnergyBalanceReport } from "./components/energy-balance-report";
import { GHGReport } from "./components/ghg-report";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Reports & Analytics"
        description="Generate and view various energy reports and analyses."
      >
        <Button size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Current View
        </Button>
      </PageHeader>
      <Tabs defaultValue="energy-balance">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="energy-balance">Energy Balance</TabsTrigger>
          <TabsTrigger value="ghg-inventory">GHG Inventory</TabsTrigger>
        </TabsList>
        <TabsContent value="energy-balance" className="mt-6">
          <EnergyBalanceReport />
        </TabsContent>
        <TabsContent value="ghg-inventory" className="mt-6">
          <GHGReport />
        </TabsContent>
      </Tabs>
    </div>
  );
}
