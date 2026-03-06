"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { updateBankDetails } from "@/lib/actions/banks";

function EditBankDetailsForm({ item, initialData, mode = "edit", children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateBankDetails}
            returnURL="/personal-details"
            mode={mode}
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditBankDetailsForm;
