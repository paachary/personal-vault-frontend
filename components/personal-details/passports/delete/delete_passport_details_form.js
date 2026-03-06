"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deletePassportDetails } from "@/lib/actions/passports";

function DeletePassportDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deletePassportDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeletePassportDetailsForm;
