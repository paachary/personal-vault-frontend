"use client";

import styles from "./register.module.css";
import classes from "@/components/personal-details/details.module.css";

import { useState, useEffect } from "react";

import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";
import FourColumnContainer from "@/components/common/container/4-col-container";

export default function NewUserRegisterPwdPage() {
    const [adminFlag, setAdminFlag] = useState("N"); // "Y" or "N"
    const [userName, setUserName] = useState("");
    const [isReadOnly, setIsReadOnly] = useState(false);

    // Auto-fill username when admin = Y

    const onChangeIsAdmin = (flag) => {
        setAdminFlag(flag);
        setIsReadOnly(flag === "Y");
        setUserName(flag.trim() === "Y" ? "SYSADMIN" : "");
    };

    const onChangeInput = (val) => {
        setUserName(val);
    };

    return (
        <FourColumnContainer>
            {/* ADMIN SWITCH */}
            <TheLabel
                inputName="is_admin"
                title="Admin"
                className={classes["edit-label"]}
            />

            {/* <div style={{ marginBottom: "2rem" }}> */}
            <fieldset className={styles["radio-group"]}>
                <div className={styles["radio-container"]}>
                    <label className={styles["label"]}>
                        <input
                            type="radio"
                            name="is_admin"
                            value="Y"
                            checked={adminFlag === "Y"}
                            onChange={() => onChangeIsAdmin("Y")}
                            tabIndex={7}
                        />
                        Yes
                    </label>
                </div>
                <div className={styles["radio-container"]}>
                    <label className={styles["label"]}>
                        <input
                            type="radio"
                            name="is_admin"
                            value="N"
                            checked={adminFlag === "N"}
                            onChange={() => onChangeIsAdmin("N")}
                            tabIndex={7}
                        />
                        No
                    </label>
                </div>
            </fieldset>
            {/* </div> */}

            {/* USER NAME */}
            <TheLabel
                inputName="user_name"
                title="User Name"
                className={classes["edit-label"]}
            />

            <TheInput
                inputName="user_name"
                // inputValue={userName}
                value={userName}
                onChange={(e) => onChangeInput(e.target.value.toUpperCase())}
                readOnly={isReadOnly}
                className={
                    isReadOnly
                        ? classes["input-disabled"]
                        : classes["input-enabled"]
                }
                style={{
                    marginBottom: "2rem",
                    textTransform: "uppercase",
                }}
                tabIndex={8}
            />

            {/* PASSWORD */}
            <TheLabel
                inputName="password"
                title="Password"
                className={classes["edit-label"]}
            />

            <TheInput
                inputName="password"
                className={classes["input-enabled"]}
                style={{ marginBottom: "2rem" }}
                tabIndex={9}
                inputType="password"
            />

            {/* CONFIRM PASSWORD */}
            <TheLabel
                inputName="confirm_password"
                title="Confirm Password"
                className={classes["edit-label"]}
            />

            <TheInput
                inputName="confirm_password"
                className={classes["input-enabled"]}
                style={{ marginBottom: "2rem" }}
                tabIndex={10}
                inputType="password"
            />
        </FourColumnContainer>
    );
}
