"use client";
import classes from "@/components/personal-details/details.module.css";

import { useRouter } from "next/navigation";
import Modal from "../common/modal/modal";
import TheInput from "../common/input/the-input";
import TheLabel from "../common/input/the-label";

function DeleteItem({
    id,
    item,
    isModalOpen,
    setIsModalOpen,
    attribute,
    value,
    children,
}) {
    const router = useRouter();
    const onClose = () => {
        setIsModalOpen(false);
        router.push(`../${item}`);
    };
    return (
        <>
            <Modal isOpen={isModalOpen} onClose={onClose}>
                <h2 style={{ textAlign: "center" }}>Delete {item} Details</h2>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "1rem",
                        marginTop: "2rem",
                        fontSize: "1.2rem",
                        color: "red",
                    }}
                >
                    <p>You are about to delete the details for {item} with</p>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "1.2rem",
                        }}
                    >
                        <input value={id} name="id" hidden readOnly />
                        <TheLabel
                            title={attribute}
                            inputName={attribute}
                            style={{
                                color: "black",
                                fontWeight: "900",
                                fontSize: "1.4rem",
                                textAlign: "center",
                                paddingLeft: "2.4rem",
                            }}
                        />

                        <TheInput
                            inputName={attribute}
                            inputValue={value}
                            readOnly
                            className={classes["input"]}
                            style={{
                                fontWeight: "900",
                                fontSize: "1.4rem",
                                textAlign: "center",
                                width: "400px",
                            }}
                        />
                    </div>
                    <p>This operation is irreversible. Are you sure?</p>
                </div>
                {children}
            </Modal>
        </>
    );
}

export default DeleteItem;
