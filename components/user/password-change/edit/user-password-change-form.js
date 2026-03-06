"use client";

import RowColContainer from "@/components/common/container/row-col-container";

import CommonDetailsFunction from "@/components/common/form/common-details";
import { updateUserPassword } from "@/lib/actions/user";

export default function UserPasswordChangeForm({ children }) {
    return (
        <RowColContainer style={{ paddingLeft: "0.4rem" }}>
            <CommonDetailsFunction
                item="user"
                initialData={undefined}
                actionFn={updateUserPassword}
                returnURL="/login"
            >
                {children}
            </CommonDetailsFunction>
        </RowColContainer>
    );
}
