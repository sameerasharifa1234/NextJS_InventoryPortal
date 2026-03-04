import DashboardPage from "@/components/dashboard/Dashboard";
import DashboardLayout from "@/components/layout/Layout";

export default function Dashboard(){
    return(
        <>
        <DashboardLayout>
            <DashboardPage/>
        </DashboardLayout>
        </>
    )
}