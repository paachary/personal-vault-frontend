import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteMiscDetails } from "@/lib/actions/misc";

function DeleteMiscItemDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteMiscDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteMiscItemDetailsForm;
