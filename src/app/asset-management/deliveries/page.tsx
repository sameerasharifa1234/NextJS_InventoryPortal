import PendingDeliveries from "@/components/asset-management/PendingDeliveries";
import DashboardLayout from "@/components/layout/Layout";

export default function Deliveries(){
    return(
        <>
        <DashboardLayout>
            <PendingDeliveries/>
        </DashboardLayout>
        </>
    )
}