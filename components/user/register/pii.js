import styles from "./register.module.css";
import classes from "@/components/personal-details/details.module.css";

import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";
import FourColumnContainer from "@/components/common/container/4-col-container";

export default function NewUserRegisterPiiPage() {
    return (
        <FourColumnContainer>
            <TheLabel
                inputName="first_name"
                title="First Name"
                className={classes["edit-label"]}
            />
            <TheInput
                inputName="first_name"
                inputValue=""
                className={classes["input-enabled"]}
                style={{
                    marginBottom: "2rem",
                    textTransform: "upperCase",
                }}
                tabIndex={1}
            />
            <TheLabel
                inputName="last_name"
                title="Last Name"
                className={classes["edit-label"]}
            />
            <TheInput
                inputName="last_name"
                inputValue=""
                className={classes["input-enabled"]}
                style={{
                    marginBottom: "2rem",
                    textTransform: "upperCase",
                }}
                tabIndex={2}
            />

            <TheLabel
                inputName="genderLabel"
                title="Gender"
                className={classes["edit-label"]}
            />
            <fieldset className={styles["radio-group"]}>
                <div className={styles["radio-container"]}>
                    <input
                        type="radio"
                        id="female"
                        name="gender"
                        value="Female"
                        defaultChecked
                        tabIndex={3}
                        className={styles["input"]}
                    />
                    <label htmlFor="female" className={styles["label"]}>
                        Female
                    </label>
                </div>
                <div className={styles["radio-container"]}>
                    <input
                        type="radio"
                        id="male"
                        name="gender"
                        value="Male"
                        tabIndex={3}
                        className={styles["input"]}
                    />
                    <label htmlFor="male" className={styles["label"]}>
                        Male
                    </label>
                </div>
            </fieldset>
            <TheLabel
                inputName="date_of_birth"
                title="Date of Birth"
                className={classes["edit-label"]}
            />
            <TheInput
                inputName="date_of_birth"
                inputValue=""
                className={classes["input-enabled"]}
                style={{
                    marginBottom: "2rem",
                }}
                tabIndex={4}
                inputType="date"
            />
            <TheLabel
                inputName="email"
                title="Email Id"
                className={classes["edit-label"]}
            />
            <TheInput
                inputName="email"
                inputValue=""
                className={classes["input-enabled"]}
                style={{
                    marginBottom: "2rem",
                }}
                tabIndex={5}
                inputType="email"
            />
            <TheLabel
                inputName="mobile_number"
                title="Mobile Number"
                className={classes["edit-label"]}
            />
            <TheInput
                inputName="mobile_number"
                className={classes["input-enabled"]}
                style={{
                    marginBottom: "2rem",
                }}
                tabIndex={6}
                inputType="tel"
                inputValue=""
            />
        </FourColumnContainer>
    );
}
