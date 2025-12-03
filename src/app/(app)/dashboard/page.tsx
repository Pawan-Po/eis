import { PageHeader } from "@/app/components/page-header";
import { OverviewCards } from "./components/overview-cards";
import { EnergyBreakdownChart } from "./components/energy-breakdown-chart";
import { GhgEmissionsTrend } from "./components/ghg-emissions-trend";
import { DataValidationSummary } from "./components/data-validation-summary";
import { SystemStatusOverview } from "./components/system-status-overview";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <PageHeader title="Dashboard" description="Welcome to the Energy Information System." />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <OverviewCards />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-full lg:col-span-4">
                    <EnergyBreakdownChart />
                </div>
                <div className="col-span-full lg:col-span-3">
                    <GhgEmissionsTrend />
                </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
                <DataValidationSummary />
                <SystemStatusOverview />
            </div>
        </div>
    )
}
