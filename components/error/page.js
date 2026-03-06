import styles from "./error.module.css";

export default function Error({ errors }) {
    return (
        <>
            {errors && errors.length > 0 && (
                <div>
                    {errors.slice(0, 5).map((error, index) => (
                        <p className={styles["error-message"]} key={index}>
                            {error}
                        </p>
                    ))}
                </div>
            )}
        </>
    );
}
