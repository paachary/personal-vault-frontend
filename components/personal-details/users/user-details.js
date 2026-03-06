"use client";

import useUserData from "@/hooks/useUserData";

import DisplayUserDetailsPage from "./display-user-details";

const UserDetailsPage = ({}) => {
    const [userData, userAddress, fullName] = useUserData();

    return (
        <>
            <DisplayUserDetailsPage
                userName={userData?.user_name}
                fullName={fullName}
                email={userData?.email}
                mobileNumber={userData?.mobile_number}
            />
        </>
    );
};

export default UserDetailsPage;
