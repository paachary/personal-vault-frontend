import classes from "@/components/personal-details/details.module.css";

import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";

export default function UserPasswordChange({}) {
    return (
        <>
            <FourColumnContainer>
                <TheLabel
                    inputName="existing_password"
                    title="Existing Password"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="existing_password"
                    inputValue=""
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={1}
                    inputType="password"
                />
                <div></div>
                <div></div>
                <TheLabel
                    inputName="password"
                    title="New Password"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="password"
                    inputValue=""
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={2}
                    inputType="password"
                />
                <TheLabel
                    inputName="confirm_password"
                    title="Confirm New Password"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="confirm_password"
                    inputValue=""
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={2}
                    inputType="password"
                />
            </FourColumnContainer>
        </>
    );
}
