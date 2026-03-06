"use client";
import ButtonComponent from "../button/button";
import styles from "./modal.module.css";

export default function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            {/* stopPropagation prevents closing when clicking inside the modal */}
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <ButtonComponent
                    title="&times;"
                    type="button"
                    btnType="cancel"
                    className={styles.closeButton}
                    onClick={onClose}
                />

                <div className={styles.content}>{children}</div>
                <div className="btn-container" style={{ marginTop: "3rem" }}>
                    <ButtonComponent
                        title="Cancel"
                        type="button"
                        btnType="cancel"
                        onClick={onClose}
                    />
                    <ButtonComponent
                        title="Yes"
                        type="submit"
                        btnType="delete"
                    />
                </div>
            </div>
        </div>
    );
}
