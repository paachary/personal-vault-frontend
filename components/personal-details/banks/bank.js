import AccountCard from "../../common/card/account-card";
import styles from "@/components/personal-details/details.module.css";

export default function BankDetailsPage({ data }) {
    return (
        <>
            <main className={styles.container}>
                <h1 className={styles.heading}>Your Accounts</h1>

                <div className={styles.grid}>
                    {data.map((acc) => (
                        <AccountCard
                            key={acc.id}
                            data={acc}
                            pk={acc.id}
                            item="Banks"
                            title={acc.bank_name}
                            display={acc.user_id}
                        />
                    ))}
                </div>
            </main>
        </>
    );
}
