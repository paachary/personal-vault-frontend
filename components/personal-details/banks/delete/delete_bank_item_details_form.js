"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteBankDetails } from "@/lib/actions/banks";

function DeleteBankItemDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteBankDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteBankItemDetailsForm;
