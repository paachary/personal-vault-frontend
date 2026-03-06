"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteAadhaarDetails } from "@/lib/actions/aadhaar";

function DeleteAadhaarDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteAadhaarDetails}
            returnURL="/personal-details/"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteAadhaarDetailsForm;
