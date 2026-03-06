import CommonDetailsFunction from "@/components/common/form/common-details";
import { addMiscDetails } from "@/lib/actions/misc";

function AddMiscDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addMiscDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddMiscDetailsForm;
