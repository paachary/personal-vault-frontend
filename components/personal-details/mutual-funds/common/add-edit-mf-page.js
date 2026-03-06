import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";

import AddMutualFundDetailsForm from "../add/add-mf-details-form";
import EditMutualFundDetailsForm from "../edit/edit-mf-details-form";
import ViewMutualFundDetailsForm from "../view/view-mf-details-form";

const AddEditMutualFundPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddMutualFundDetailsForm,
        edit: EditMutualFundDetailsForm,
        view: ViewMutualFundDetailsForm,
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
                        inputName="folio_number"
                        title="Folio Number"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="folio_number"
                        inputValue={computedData?.folio_number || " "}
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
                        inputName="fund_name"
                        title="Fund Name"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="fund_name"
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
                        inputValue={computedData?.fund_name || " "}
                        readOnly={mode === "add" ? false : true}
                    />
                    <TheLabel
                        inputName="login_password"
                        title="Login Password"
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
                        tabIndex={mode === "add" ? 6 : 5}
                        readOnly={mode === "view" ? true : false}
                    />
                    <TheLabel
                        inputName="mobile_number"
                        title="Registered Mobile Number"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="mobile_number"
                        inputType="tel"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 3 : 2}
                        inputValue={computedData?.mobile_number || " "}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="transaction_password"
                        title="Transaction Password"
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
                        tabIndex={mode === "add" ? 7 : 6}
                        inputValue={computedData?.transaction_password || " "}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="email_id"
                        title="Registered Email Id"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="email_id"
                        inputType="email"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 4 : 3}
                        inputValue={computedData?.email_id || " "}
                        readOnly={mode === "view" ? true : false}
                    />
                    <TheLabel
                        inputName="mpin"
                        title="MPin"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="mpin"
                        inputType="number"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 8 : 7}
                        inputValue={computedData?.mpin || " "}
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

export default AddEditMutualFundPage;
