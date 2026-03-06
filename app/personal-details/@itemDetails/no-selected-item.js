import classes from "./styles.module.css";
import useUserData from "@/hooks/useUserData";

import UserHeaderPage from "@/components/user/header/page";

function NoSelectedItemPage({}) {
    const [userData, userAddress, fullName] = useUserData();

    return (
        <>
            <UserHeaderPage fullName={fullName} />

            <div className={classes["no-selected-item-container"]}>
                <h1 className={classes["no-selected-item-title"]}>
                    Select an item to view details
                </h1>
            </div>
        </>
    );
}

export default NoSelectedItemPage;
