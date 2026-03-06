"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteMutualFundDetails } from "@/lib/actions/mutual-funds";

function DeleteMutualFundItemDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteMutualFundDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteMutualFundItemDetailsForm;
