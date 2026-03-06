"use client";

import Link from "next/link";
import { useState } from "react";

import styles from "./register.module.css";

import UserForm from "@/components/auth/user-form";

import NewUserRegisterAddressPage from "@/components/user/register/address";
import NewUserRegisterPwdPage from "@/components/user/register/user-pwd";
import NewUserRegisterPiiPage from "@/components/user/register/pii";
import Accordion from "@/components/layout/accordion/page";

export default function RegisterPage() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (event, index) => {
        event.preventDefault();
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <>
            <UserForm type="register">
                <div className={styles["accordion"]}>
                    <Accordion
                        title="Username / Password Details"
                        openIndex={openIndex}
                        index={1}
                        onClick={(event) => toggle(event, 1)}
                    >
                        <NewUserRegisterPwdPage />
                    </Accordion>
                    <Accordion
                        title="Personal Information"
                        onClick={(event) => toggle(event, 0)}
                        index={0}
                        openIndex={openIndex}
                    >
                        <NewUserRegisterPiiPage />
                    </Accordion>

                    <Accordion
                        title="Address Details"
                        openIndex={openIndex}
                        index={2}
                        onClick={(event) => toggle(event, 2)}
                    >
                        <NewUserRegisterAddressPage />
                    </Accordion>
                </div>
            </UserForm>

            <div className="register-link">
                <p>
                    Already registered? <Link href="/login">Login</Link>
                </p>
            </div>
        </>
    );
}
