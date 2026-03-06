"use client";

import classes from "../styles.module.css";

import ViewUserCommFormPage from "./user-comm-form";
import UserCommunicationPage from "../user-comm";

import useUserData from "@/hooks/useUserData";
import { useAppDispatch } from "@/hooks/hooks";
import { useEffect } from "react";

export default function ViewUserCommunicationPage() {
    const [userData, userAddress, fullName] = useUserData();

    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch({
            type: "common/setRedirectURL",
            payload: `/personal-details`,
        });
    });

    return (
        <div className={classes["address-communication-container"]}>
            <ViewUserCommFormPage>
                <UserCommunicationPage
                    mode="view"
                    data={userData}
                    address={userAddress}
                ></UserCommunicationPage>
            </ViewUserCommFormPage>
        </div>
    );
}
