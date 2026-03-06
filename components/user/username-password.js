"use client";

import Link from "next/link";

import styles from "./styles.module.css";
import classes from "@/components/personal-details/details.module.css";

import FourColumnContainer from "../common/container/4-col-container";
import RowColContainer from "../common/container/row-col-container";
import TheInput from "@/components/common/input/the-input";
import TheLabel from "@/components/common/input/the-label";
import UserHeaderPage from "./header/page";

import useUserData from "@/hooks/useUserData";

export default function UsernamePasswordPage({}) {
    const [userData, userAddress, fullName] = useUserData();

    return (
        <>
            <UserHeaderPage fullName={fullName} />

            <div className={styles["user-email-container"]}>
                <RowColContainer style={{ marginTop: "2rem" }}>
                    <FourColumnContainer>
                        <TheLabel inputName="user_name" title="User Name" />
                        <TheInput
                            inputName="user_name"
                            inputValue={userData?.user_name}
                            disabled
                            className={classes["input"]}
                        />
                        <div
                            style={{
                                width: "500px",
                            }}
                        >
                            Click to change &nbsp;&nbsp;
                            <Link href="/user/password">
                                <span
                                    style={{ fontWeight: "800", color: "blue" }}
                                >
                                    password
                                </span>
                            </Link>
                        </div>
                    </FourColumnContainer>
                </RowColContainer>
            </div>
        </>
    );
}
