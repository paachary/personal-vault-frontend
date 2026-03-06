"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { updateAadhaarDetails } from "@/lib/actions/aadhaar";

function EditAadhaarDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateAadhaarDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditAadhaarDetailsForm;
