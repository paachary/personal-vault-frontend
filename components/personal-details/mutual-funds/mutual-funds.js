import AccountCard from "../../common/card/account-card";
import styles from "@/components/personal-details/details.module.css";

export default function MutualFundsDetailsPage({ data }) {
    return (
        <>
            <main className={styles.container}>
                <h1 className={styles.heading}>Your Mutual Funds</h1>

                <div className={styles.grid}>
                    {data.map((mf) => (
                        <AccountCard
                            key={mf.folio_number}
                            data={mf}
                            pk={mf.id}
                            item="MFs"
                            title={mf.fund_name}
                            display={mf.folio_number}
                        />
                    ))}
                </div>
            </main>
        </>
    );
}
