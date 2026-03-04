import InactiveAssetsPage from "@/components/inventory/InactiveAssets";
import DashboardLayout from "@/components/layout/Layout";

export default function inactive(){
    return(
        <>
        <DashboardLayout>
            <InactiveAssetsPage/>
        </DashboardLayout>
        </>
    )
}