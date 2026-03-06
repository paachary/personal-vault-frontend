import { ViewFormNavigation } from "@/components/layout/view-form-navigation";

function ViewMiscDetailsForm({ initialData: misc, children, item }) {
    return (
        <ViewFormNavigation item={item} pk={misc.id}>
            {children}
        </ViewFormNavigation>
    );
}

export default ViewMiscDetailsForm;
