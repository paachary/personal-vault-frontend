"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { addBankDetails } from "@/lib/actions/banks";

function AddBankDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            // initialData={initialData}
            actionFn={addBankDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddBankDetailsForm;
