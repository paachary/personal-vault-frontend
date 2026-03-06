"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { addPANDetails } from "@/lib/actions/pan";

function AddPANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            // initialData={initialData}
            actionFn={addPANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddPANDetailsForm;
