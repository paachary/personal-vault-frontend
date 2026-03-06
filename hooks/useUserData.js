import { useMemo } from "react";
import { useAppSelector } from "./hooks";

import { capitalize } from "@/util/validate-text";

const useUserData = () => {
    const userData = useAppSelector((state) => state.auth.userData);

    const userAddress = useAppSelector((state) => state.auth.userAddress);

    const fullName = useMemo(
        () =>
            capitalize(userData?.first_name?.toLocaleLowerCase()) +
            " " +
            capitalize(userData?.last_name?.toLocaleLowerCase()),
        [userData?.first_name, userData?.last_name],
    );
    return [userData, userAddress, fullName];
};
export default useUserData;
