"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updateMutualFundDetails } from "@/lib/actions/mutual-funds";

function EditMutualFundDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateMutualFundDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditMutualFundDetailsForm;
