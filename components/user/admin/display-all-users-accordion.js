// "use client";

import styles from "../styles.module.css";

import { useCallback, useState } from "react";

import Accordion from "@/components/common/accordion/page";

import DisplayUserDetailsPage from "@/components/personal-details/users/display-user-details";

import { capitalize } from "@/util/validate-text";

export default function DisplayAllUsersAccordionPage({ usersData }) {
    const fullName = useCallback((fname, lname) => {
        return capitalize(fname) + " " + capitalize(lname);
    }, []);

    const userNames = useMemo(() => Object.keys(usersData), [usersData]);

    const [open, setOpen] = useState(() => userNames.map(() => false));

    const toggle = (event, index) => {
        event.preventDefault();
        setOpen((prev) =>
            prev.map((flag, i) => {
                return i === index ? !flag : flag;
            })
        );
    };

    return (
        <>
            <div className={styles["h3-heading"]}>Registered Users</div>
            <ul
                style={{
                    marginTop: "2rem",
                    listStyle: "none",
                    height: "900px",
                    overflowY: "scroll",
                }}
            >
                {Object.entries(usersData).map(([user_name, user], index) => (
                    <li key={user_name} style={{ marginBottom: "2rem" }}>
                        <Accordion
                            customClasses={styles["title"]}
                            onClick={(event) => toggle(event, index)}
                            title={user_name}
                            condition={open[index]}
                        >
                            {open[index] && (
                                <DisplayUserDetailsPage
                                    userName={user_name}
                                    fullName={fullName(
                                        user.first_name,
                                        user.last_name
                                    )}
                                    email={user.email}
                                    mobileNumber={user.mobile_number}
                                ></DisplayUserDetailsPage>
                            )}
                        </Accordion>
                    </li>
                ))}
            </ul>
        </>
    );
}
