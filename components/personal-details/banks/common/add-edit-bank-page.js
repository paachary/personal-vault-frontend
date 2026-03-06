import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";
import AddBankDetailsForm from "../add/add-bank-details-form";
import EditBankDetailsForm from "../edit/edit-bank-details-form";
import FourColumnContainer from "@/components/common/container/4-col-container";
import ViewBankDetailsForm from "../view/view-bank-details-form";

const AddEditBankPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddBankDetailsForm,
        edit: EditBankDetailsForm,
        view: ViewBankDetailsForm,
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
                <input
                    value={computedData?.id ?? 0}
                    name="id"
                    hidden
                    readOnly
                />
                <FourColumnContainer>
                    <TheLabel
                        inputName="bank_name"
                        title="Bank Name"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="bank_name"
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
                        inputValue={computedData?.bank_name || " "}
                        readOnly={mode === "add" ? false : true}
                    />
                    <TheLabel
                        inputName="login_password"
                        title="Web Login Password"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="login_password"
                        inputValue={computedData?.login_password || " "}
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 4 : 3}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="customer_id"
                        title="Customer Id"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="customer_id"
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 2 : 1}
                        inputValue={computedData?.customer_id || " "}
                        readOnly={mode === "add" ? false : true}
                    />

                    <TheLabel
                        inputName="transaction_password"
                        title="Web Transaction Password"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="transaction_password"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 5 : 4}
                        inputValue={computedData?.transaction_password || " "}
                        readOnly={mode === "view" ? true : false}
                    />
                    <TheLabel
                        inputName="user_id"
                        title="Bank User Id"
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
                        tabIndex={mode === "add" ? 3 : 1}
                        readOnly={mode.includes("view") ? true : false}
                        inputValue={computedData?.user_id || " "}
                    />

                    <TheLabel
                        inputName="mobile_login_pin"
                        title="Mobile Login Pin"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="mobile_login_pin"
                        inputType="number"
                        inputValue={computedData?.mobile_login_pin || " "}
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
                    <div></div>
                    <div></div>

                    <TheLabel
                        inputName="mobile_transaction_pin"
                        title="Mobile Transaction Pin"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="mobile_transaction_pin"
                        inputType="number"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 7 : 6}
                        inputValue={computedData?.mobile_transaction_pin || " "}
                        readOnly={mode === "view" ? true : false}
                    />
                </FourColumnContainer>
            </Component>
        </RowContainer>
    );
};

export default AddEditBankPage;
