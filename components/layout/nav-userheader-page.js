"use client";

import Navigation from "@/components/navigation/navigation";
import UserHeaderPage from "@/components/user/header/page";
import useUserData from "@/hooks/useUserData";

function NavUserHeaderPage({ ...props }) {
    const [userData, userAddress, fullName] = useUserData();

    return (
        <>
            <Navigation />
            <UserHeaderPage fullName={fullName} {...props} />
        </>
    );
}
export default NavUserHeaderPage;
