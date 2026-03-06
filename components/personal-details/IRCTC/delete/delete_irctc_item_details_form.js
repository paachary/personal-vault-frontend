"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteIRCTCDetails } from "@/lib/actions/irctc";

function DeleteIRTCTCItemDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteIRCTCDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteIRTCTCItemDetailsForm;
