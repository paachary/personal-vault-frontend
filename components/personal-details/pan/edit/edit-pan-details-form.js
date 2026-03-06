"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { updatePANDetails } from "@/lib/actions/pan";

function EditPANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updatePANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditPANDetailsForm;
