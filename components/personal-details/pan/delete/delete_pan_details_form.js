"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deletePANDetails } from "@/lib/actions/pan";

function DeletePANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deletePANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeletePANDetailsForm;
