import NavUserHeaderPage from "@/components/layout/nav-userheader-page";

import styles from "./report.module.css";

export default function ReportLayoutPage({ children }) {
    return (
        <>
            <NavUserHeaderPage
                className={`header-title ${styles["report-background"]}`}
            />

            {children}
        </>
    );
}
