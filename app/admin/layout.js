import styles from "./layout.module.css";

import NavUserHeaderPage from "@/components/layout/nav-userheader-page";

export default function AdminReportsHomeLayoutPage({ children }) {
    return (
        <div className={styles["background"]}>
            <NavUserHeaderPage />

            {children}
        </div>
    );
}
