"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updatePassportDetails } from "@/lib/actions/passports";

function EditPassportDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updatePassportDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditPassportDetailsForm;
