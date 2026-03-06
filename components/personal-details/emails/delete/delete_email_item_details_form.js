"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { deleteEmailsDetails } from "@/lib/actions/emails";

function DeleteEmailItemDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={deleteEmailsDetails}
            returnURL="/personal-details"
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default DeleteEmailItemDetailsForm;
