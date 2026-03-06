"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deletePRANDetails } from "@/lib/actions/pran";

function DeletePRANDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deletePRANDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeletePRANDetailsForm;
