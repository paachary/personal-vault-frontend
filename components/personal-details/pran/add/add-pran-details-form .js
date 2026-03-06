"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { addPRANDetails } from "@/lib/actions/pran";

function AddPRANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addPRANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddPRANDetailsForm;
