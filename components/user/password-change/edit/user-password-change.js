import classes from "../../styles.module.css";
import UserPasswordChangeForm from "./user-password-change-form";
import UserPasswordChangeInputs from "./user-password-change-inputs";

export default function UserPasswordChange() {
    return (
        <div className={classes["address-communication-container"]}>
            <h3 className={classes["h3-heading"]}>Change Your Password</h3>
            <UserPasswordChangeForm>
                <UserPasswordChangeInputs />
            </UserPasswordChangeForm>
        </div>
    );
}
