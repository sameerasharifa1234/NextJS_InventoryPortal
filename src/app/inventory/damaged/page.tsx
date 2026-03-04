import DamagedItemsPage from "@/components/inventory/DamagedItems";
import DashboardLayout from "@/components/layout/Layout";

export default function damaged(){
    return(
        <>
        <DashboardLayout>
            <DamagedItemsPage/>
        </DashboardLayout>
        </>
    )
}