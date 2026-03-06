"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { updatePRANDetails } from "@/lib/actions/pran";

function EditPRANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updatePRANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditPRANDetailsForm;
