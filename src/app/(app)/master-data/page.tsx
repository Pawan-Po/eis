import { PageHeader } from "@/app/components/page-header";
import { Button } from "@/components/ui/button";
import { Download, PlusCircle, Upload } from "lucide-react";
import { MasterDataTable } from "./components/master-data-table";

export default function MasterDataPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Master Data Management"
                description="Manage core system entities like energy types and validation rules."
            >
                <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Import
                </Button>
                <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                </Button>
                <Button size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New
                </Button>
            </PageHeader>
            <MasterDataTable />
        </div>
    );
}
