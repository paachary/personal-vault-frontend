import { ViewFormNavigation } from "@/components/layout/view-form-navigation";

function ViewMutualFundDetailsForm({ initialData: mf, children, item }) {
    return (
        <ViewFormNavigation item={item} pk={mf.id}>
            {children}
        </ViewFormNavigation>
    );
}

export default ViewMutualFundDetailsForm;
