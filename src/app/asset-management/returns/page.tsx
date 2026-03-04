import PendingReturnsPage from "@/components/asset-management/PendingReturns";
import DashboardLayout from "@/components/layout/Layout";

export default function returns(){
    return(
        <>
        <DashboardLayout>
            <PendingReturnsPage/>
        </DashboardLayout>
        </>
    )
}