import styles from "./report.module.css";

import { useState } from "react";

import ExportToWord from "./export-to-word-button";
import Reports from "./page";

export default function BaseReportPage({
    itemsList,
    newItems,
    userDocument,
    fn,
}) {
    const [open, setOpen] = useState(itemsList.map(() => false));

    return (
        <>
            <ExportToWord userDocument={userDocument} newItems={newItems} />
            <div
                className={`${styles["report-container"]} ${styles["report-background"]}`}
            >
                <ul>
                    {itemsList.map((item, index) => (
                        <Reports
                            key={index}
                            item={item}
                            open={open}
                            index={index}
                            setOpen={setOpen}
                            fn={fn}
                        />
                    ))}
                </ul>
            </div>
        </>
    );
}
