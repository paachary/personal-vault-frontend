"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { addAadhaarDetails } from "@/lib/actions/aadhaar";

function AddAadhaarDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addAadhaarDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddAadhaarDetailsForm;
