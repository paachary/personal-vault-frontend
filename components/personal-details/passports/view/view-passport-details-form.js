import { ViewFormNavigation } from "@/components/layout/view-form-navigation";

function ViewPassportDetailsForm({ initialData: passport, children, item }) {
    return (
        <ViewFormNavigation item={item} pk={passport.id}>
            {children}
        </ViewFormNavigation>
    );
}

export default ViewPassportDetailsForm;
