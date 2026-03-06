import { ViewFormNavigation } from "@/components/layout/view-form-navigation";

function ViewIRCTCDetailsForm({ initialData: irctc, children, item }) {
    return (
        <ViewFormNavigation item={item} pk={irctc.id}>
            {children}
        </ViewFormNavigation>
    );
}

export default ViewIRCTCDetailsForm;
