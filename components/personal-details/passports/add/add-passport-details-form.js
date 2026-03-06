"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { addPassportDetails } from "@/lib/actions/passports";

function AddPassportDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addPassportDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddPassportDetailsForm;
