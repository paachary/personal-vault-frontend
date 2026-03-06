"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { addMutualFundDetails } from "@/lib/actions/mutual-funds";

function AddMutualFundDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addMutualFundDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddMutualFundDetailsForm;
