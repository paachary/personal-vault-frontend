import { ViewFormNavigation } from "@/components/layout/view-form-navigation";

function ViewBankDetailsForm({ initialData: bank, children, item }) {
    return (
        <ViewFormNavigation item={item} pk={bank.id}>
            {children}
        </ViewFormNavigation>
    );
}

export default ViewBankDetailsForm;
