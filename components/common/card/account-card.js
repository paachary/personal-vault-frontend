import styles from "./account-card.module.css";

import { useRouter } from "next/navigation";

export default function AccountCard({ data, pk, item, title, display = "" }) {
    const router = useRouter();

    const handleClick = () => {
        router.push(`/personal-details/${item}/view-details?search=${pk}`);
    };

    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3 className={styles.title}>{title}</h3>
                <span className={styles.number}>
                    {display === "" ? pk : display}
                </span>
            </div>
            <button className={styles.button} onClick={handleClick}>
                View Details
            </button>
        </div>
    );
}
