"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updateIRCTCDetails } from "@/lib/actions/irctc";

function EditIRCTCDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateIRCTCDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditIRCTCDetailsForm;
