"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { addEmailsDetails } from "@/lib/actions/emails";

function AddEmailDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={addEmailsDetails}
            returnURL={`/personal-details`}
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default AddEmailDetailsForm;
