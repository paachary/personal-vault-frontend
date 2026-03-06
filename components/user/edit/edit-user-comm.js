"use client";

import classes from "../styles.module.css";

import UserEditForm from "./user-comm-form";
import UserCommunicationPage from "../user-comm";
import useUserData from "@/hooks/useUserData";

export default function EditUserCommunicationPage() {
    const [userData, userAddress, fullName] = useUserData();

    const userDataMod = {
        email: userData?.email,
        mobile_number: userData?.mobile_number,
    };

    userDataMod["address"] = userAddress;

    return (
        <div className={classes["address-communication-container"]}>
            <h3 className={classes["h3-heading"]}>Edit Your Details</h3>
            <UserEditForm initialData={userDataMod}>
                <UserCommunicationPage
                    mode="edit"
                    data={userData}
                    address={userAddress}
                ></UserCommunicationPage>
            </UserEditForm>
        </div>
    );
}
