import AccountCard from "../../common/card/account-card";
import styles from "@/components/personal-details/details.module.css";

export default function PassportsDetailsPage({ data }) {
    return (
        <>
            <main className={styles.container}>
                <h1 className={styles.heading}>Your Passports</h1>

                <div className={styles.grid}>
                    {data.map((passport) => (
                        <AccountCard
                            key={passport.passport_number}
                            data={passport}
                            pk={passport.id}
                            item="Passports"
                            title={passport.passport_number}
                            display={passport.issuer_country}
                        />
                    ))}
                </div>
            </main>
        </>
    );
}
