import classes from "@/components/personal-details/details.module.css";

import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";

export default function UserCommunicationPage({ mode, data, address }) {
    return (
        <>
            <FourColumnContainer>
                <TheLabel
                    inputName="email"
                    title="Email Id"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="email"
                    inputType="email"
                    inputValue={data?.email}
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={1}
                    readOnly={mode === "view" ? true : false}
                />
                <TheLabel
                    inputName="mobile_number"
                    title="Mobile Number"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="mobile_number"
                    inputType="number"
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={2}
                    readOnly={mode === "view" ? true : false}
                    inputValue={data?.mobile_number || " "}
                />
                <TheLabel
                    inputName="address.street"
                    title="Street Name"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="address.street"
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    inputValue={address?.street || " "}
                    tabIndex={3}
                    readOnly={mode === "view" ? true : false}
                />
                <TheLabel
                    inputName="address.city"
                    title="City"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="address.city"
                    inputValue={address?.city || " "}
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    tabIndex={4}
                    readOnly={mode === "view" ? true : false}
                />

                <TheLabel
                    inputName="address.postal_code"
                    title="Postal Code"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="address.postal_code"
                    inputType="number"
                    inputValue={address?.postal_code || " "}
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={5}
                    readOnly={mode === "view" ? true : false}
                />
                <TheLabel
                    inputName="address.country"
                    title="Country"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="address.country"
                    className={
                        mode === "view"
                            ? classes["input-disabled"]
                            : classes["input-enabled"]
                    }
                    style={{ marginBottom: "2rem", textTransform: "upperCase" }}
                    inputValue={address?.country || " "}
                    tabIndex={6}
                    readOnly={mode === "view" ? true : false}
                />
            </FourColumnContainer>
        </>
    );
}
