import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";

import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";
import AddPassportDetailsForm from "../add/add-passport-details-form";
import EditPassportDetailsForm from "../edit/edit-passport-details-form";
import ViewPassportDetailsForm from "../view/view-passport-details-form";

const AddEditPassportPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddPassportDetailsForm,
        edit: EditPassportDetailsForm,
        view: ViewPassportDetailsForm,
    };
    const Component = componentMap[mode];

    return (
        <RowContainer>
            <Component
                key="1"
                item={item}
                initialData={computedData}
                mode={mode}
            >
                <FourColumnContainer>
                    <TheLabel
                        inputName="passport_number"
                        title="Passport Number"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="passport_number"
                        inputValue={computedData?.passport_number || " "}
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 1 : 0}
                        readOnly={mode === "add" ? false : true}
                    />
                    <TheLabel
                        inputName="issuer_country"
                        title="Issuer Country"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="issuer_country"
                        inputValue={computedData?.issuer_country || " "}
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 4 : 3}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="issue_date"
                        title="Issue Date"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="issue_date"
                        inputType="date"
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 2 : 1}
                        inputValue={computedData?.issue_date || " "}
                        readOnly={mode.includes("view") ? true : false}
                    />
                    <TheLabel
                        inputName="user_id"
                        title="User Id"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="user_id"
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 5 : 4}
                        readOnly={mode.includes("view") ? true : false}
                        inputValue={computedData?.user_id || " "}
                    />
                    <TheLabel
                        inputName="expiry_date"
                        title="Expiry Date"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="expiry_date"
                        inputValue={computedData?.expiry_date || " "}
                        inputType="date"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 3 : 2}
                        readOnly={mode === "view" ? true : false}
                    />
                    <TheLabel
                        inputName="password"
                        title="Web Password"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="password"
                        inputValue={computedData?.password || " "}
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 6 : 5}
                        readOnly={mode === "view" ? true : false}
                    />
                    <input
                        value={computedData?.id ?? 0}
                        name="id"
                        hidden
                        readOnly
                    />
                </FourColumnContainer>
            </Component>
        </RowContainer>
    );
};

export default AddEditPassportPage;
