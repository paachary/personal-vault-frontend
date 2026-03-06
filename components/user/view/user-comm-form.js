"use client";

import { useRouter } from "next/navigation";

import RowColContainer from "../../common/container/row-col-container";

import ButtonComponent from "../../common/button/button";

export default function ViewUserCommFormPage({ children }) {
    const router = useRouter();

    function handleOnClick() {
        router.replace("/user/edit");
    }
    return (
        <RowColContainer style={{ paddingLeft: "0.4rem" }}>
            {children}
            <div className="btn-container">
                <ButtonComponent
                    title="Edit"
                    btnType="update"
                    type="button"
                    onClick={handleOnClick}
                />
            </div>
        </RowColContainer>
    );
}
