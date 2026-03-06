import styles from "./styles.module.css";

export default function Accordion({
    title,
    openIndex,
    index,
    onClick,
    children,
}) {
    return (
        <div
            className={`${styles["accordion-item"]}
        ${openIndex === index ? styles["active"] : undefined}`}
        >
            <div className={styles["item-section"]}>
                <button className={styles["header"]} onClick={onClick}>
                    <span>{title}</span>

                    <span
                        className={`${styles["arrow"]} ${
                            openIndex === index ? styles["rotate"] : undefined
                        }`}
                    >
                        {/* ▼ */}
                        <i className="fa-sharp fa-solid fa-chevron-down"></i>
                    </span>
                </button>
                <div
                    className={`${styles["content"]} ${
                        openIndex === index ? styles["open"] : ""
                    }`}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}
