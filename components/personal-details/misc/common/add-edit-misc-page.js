import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";

import AddMiscDetailsForm from "../add/add-misc-details-form";
import EditMiscDetailsForm from "../edit/edit-misc-details-form";
import ViewMiscDetailsForm from "../view/view-misc-details-form";

const AddEditMiscPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddMiscDetailsForm,
        edit: EditMiscDetailsForm,
        view: ViewMiscDetailsForm,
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
                        inputName="type_code"
                        title="Type Code"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="type_code"
                        inputValue={computedData?.type_code || " "}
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
                        inputName="description"
                        title="Description"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="description"
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        inputValue={computedData?.description || " "}
                        tabIndex={mode === "add" ? 1 : 2}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="key_1"
                        title="Header Attribute 1"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="key_1"
                        inputValue={computedData?.key_1 || " "}
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 2 : 3}
                        readOnly={mode === "add" ? false : true}
                    />
                    <TheLabel
                        inputName="val_1"
                        title="Value Attribute 1"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="val_1"
                        inputValue={computedData?.val_1 || " "}
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 2 : 3}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="key_2"
                        title="Header Attribute 2"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="key_2"
                        inputValue={computedData?.key_2 || " "}
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "upperCase",
                        }}
                        tabIndex={mode === "add" ? 2 : 3}
                        readOnly={mode === "add" ? false : true}
                    />
                    <TheLabel
                        inputName="val_2"
                        title="Value Attribute 2"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="val_2"
                        inputValue={computedData?.val_2 || " "}
                        className={
                            mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 2 : 3}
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

export default AddEditMiscPage;
