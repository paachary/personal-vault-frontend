"use client";

import { useState } from "react";

import styles from "./report.module.css";

import Accordion from "@/components/layout/accordion/page";

import { useAppSelector } from "@/hooks/hooks";
import AdminItemWiseReport from "./admin-item-report";
import ExportToWord from "@/components/report/export-to-word-button";

export default function AdminReportsPage({}) {
    const isEmpty = (obj) => Object.keys(obj).length === 0;

    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (event, index) => {
        event.preventDefault();
        setOpenIndex(openIndex === index ? null : index);
    };

    const usersData = useAppSelector((state) => state.details.usersData);

    const newItems = useAppSelector((state) => state.details.newItems);
    const newItemsList = useAppSelector((state) => state.details.newItemsList);

    return (
        <>
            <ul className={styles["accordion"]} style={{ listStyle: "none" }}>
                {Object.keys(usersData).map((userName, index) => {
                    return (
                        <li key={userName}>
                            <Accordion
                                title={`${userName}`}
                                onClick={(event) => toggle(event, index)}
                                index={index}
                                openIndex={openIndex}
                                key={userName}
                            >
                                {!isEmpty(newItems[userName]) && (
                                    <>
                                        <ExportToWord
                                            userDocument={usersData[userName]}
                                            newItems={newItems[userName]}
                                        />

                                        <AdminItemWiseReport
                                            user={userName}
                                            data={usersData[userName]}
                                            newItems={newItems[userName]}
                                            newItemsList={
                                                newItemsList[userName]
                                            }
                                        ></AdminItemWiseReport>
                                    </>
                                )}
                                {isEmpty(newItems[userName]) && (
                                    <p className="no-data">No Data Yet!</p>
                                )}
                            </Accordion>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
