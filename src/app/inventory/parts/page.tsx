import PartsStockPage from "@/components/inventory/PartsStock";
import DashboardLayout from "@/components/layout/Layout";

export default function parts(){
    return(
        <>
        <DashboardLayout>
            <PartsStockPage/>
        </DashboardLayout>
        </>
    )
}