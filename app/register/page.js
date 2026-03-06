import RegisterPage from "@/components/user/register/page";
import styles from "./layout.module.css";

import RowColContainer from "@/components/common/container/row-col-container";

export default function RegisterUserPage() {
    return (
        <>
            <div className={styles["header"]}>Create Account</div>
            <RowColContainer style={{ width: "1200px" }}>
                <RegisterPage />
            </RowColContainer>
        </>
    );
}
