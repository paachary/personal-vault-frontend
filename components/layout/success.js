"use client";
import { useEffect } from "react";

import { useAppSelector } from "@/hooks/hooks";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import NoSelectedItemPage from "@/app/personal-details/@itemDetails/no-selected-item";
import SuccessStatusMsg from "./success-status-msg";

function Success({ children }) {
    const status = useAppSelector((state) => state.common.status);
    const dispatch = useDispatch();

    const router = useRouter();
    const redirectURL = useAppSelector((state) => state.common.redirectURL);

    useEffect(() => {
        function handleReset() {
            dispatch({ type: "common/resetStatus" });
            if (redirectURL) {
                setTimeout(() => {
                    router.replace(redirectURL);
                }, 100);
            }
        }

        let timer;
        timer = setTimeout(handleReset, 400);

        return () => {
            clearTimeout(timer);
        };
    }, [dispatch, router, redirectURL]);

    return (
        <>
            {status && status.success && !status.warning && (
                <SuccessStatusMsg status={status} status_type={"success"} />
            )}

            {status && status.warning && !status.success && (
                <SuccessStatusMsg status={status} status_type={"warning"} />
            )}

            {!status.warning && !status.success && <NoSelectedItemPage />}
            {children}
        </>
    );
}

export default Success;
