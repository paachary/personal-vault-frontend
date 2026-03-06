"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { addIRCTCDetails } from "@/lib/actions/irctc";

function AddIRCTCDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addIRCTCDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddIRCTCDetailsForm;
