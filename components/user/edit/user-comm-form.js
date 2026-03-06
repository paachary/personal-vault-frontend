"use client";

import RowColContainer from "@/components/common/container/row-col-container";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updateUserDetails } from "@/lib/actions/user";

export default function UserEditForm({ initialData, children }) {
    return (
        <RowColContainer style={{ paddingLeft: "0.4rem" }}>
            <CommonDetailsFunction
                item="user"
                initialData={initialData}
                actionFn={updateUserDetails}
                returnURL="/personal-details"
            >
                {children}
            </CommonDetailsFunction>
        </RowColContainer>
    );
}
