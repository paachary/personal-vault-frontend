import classes from "@/components/personal-details/details.module.css";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";
import FourColumnContainer from "@/components/common/container/4-col-container";

export default function NewUserRegisterAddressPage() {
    return (
        <>
            <FourColumnContainer>
                <TheLabel
                    inputName="street"
                    title="Street Name"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="street"
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    inputValue=""
                    tabIndex={10}
                />
                <TheLabel
                    inputName="city"
                    title="City"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="city"
                    inputValue=""
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    tabIndex={11}
                />

                <TheLabel
                    inputName="postal_code"
                    title="Postal Code"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="postal_code"
                    inputValue=""
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                    }}
                    tabIndex={12}
                />
                <TheLabel
                    inputName="state"
                    title="State"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="state"
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    inputValue=""
                    tabIndex={13}
                />
                <TheLabel
                    inputName="country"
                    title="Country"
                    className={classes["edit-label"]}
                />
                <TheInput
                    inputName="country"
                    className={classes["input-enabled"]}
                    style={{
                        marginBottom: "2rem",
                        textTransform: "upperCase",
                    }}
                    inputValue=""
                    tabIndex={14}
                />
            </FourColumnContainer>
        </>
    );
}
