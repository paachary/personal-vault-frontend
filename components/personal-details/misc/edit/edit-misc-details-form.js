"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updateMiscDetails } from "@/lib/actions/misc";

function EditMiscDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateMiscDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditMiscDetailsForm;
