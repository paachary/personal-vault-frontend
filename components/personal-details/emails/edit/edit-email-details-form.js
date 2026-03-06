"use client";

import CommonDetailsFunction from "@/components/common/form/common-details";

import { updateEmailsDetails } from "@/lib/actions/emails";

function EditEmailDetailsForm({ item, initialData, children }) {
    return (
        <CommonDetailsFunction
            item={item}
            initialData={initialData}
            actionFn={updateEmailsDetails}
            returnURL={`/personal-details/`}
        >
            {children}
        </CommonDetailsFunction>
    );
}

export default EditEmailDetailsForm;
