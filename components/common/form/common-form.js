"use client";

import { useRouter } from "next/navigation";
import ButtonComponent from "../button/button";

function CommonForm({
    onSubmit,
    isPending,
    item,
    children,
    route = `../${item}`,
}) {
    const router = useRouter();

    let btnText = (
        <div className="btn-container">
            <ButtonComponent
                title="Back"
                btnType="back"
                disabled={isPending}
                type="button"
                onClick={handleOnClick}
            />

            <ButtonComponent
                title="Reset"
                btnType="cancel"
                disabled={isPending}
                type="reset"
            />
            <ButtonComponent
                title={isPending ? "Saving Details..." : "Save"}
                btnType="save"
                disabled={isPending}
                type="submit"
            />
        </div>
    );

    function handleOnClick() {
        router.push(route);
    }

    return (
        <form onSubmit={onSubmit} method="post">
            {children}
            {btnText}
        </form>
    );
}

export default CommonForm;
