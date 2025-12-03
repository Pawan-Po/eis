import { PageHeader } from "@/app/components/page-header";
import { UserTable } from "./components/user-table";

export default function UserManagementPage() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="User Management"
                description="Add, edit, and manage user roles and permissions."
            />
            <UserTable />
        </div>
    );
}
