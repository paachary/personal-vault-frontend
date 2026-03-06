import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import FourColumnContainer from "@/components/common/container/4-col-container";
import AddIRCTCDetailsForm from "../add/add-irctc-details-form";
import EditIRCTCDetailsForm from "../edit/edit-irctc-details-form";
import ViewIRCTCDetailsForm from "../view/view-irctc-details-form";

const AddEditIRCTCPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddIRCTCDetailsForm,
        edit: EditIRCTCDetailsForm,
        view: ViewIRCTCDetailsForm,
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
                        inputName="user_name"
                        title="User Name"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="user_name"
                        inputValue={computedData?.user_name || " "}
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 1 : 0}
                        readOnly={mode === "add" ? false : true}
                    />

                    <TheLabel
                        inputName="password"
                        title="Login Password"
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
                        tabIndex={mode === "add" ? 2 : 3}
                        readOnly={mode === "view" ? true : false}
                    />

                    <TheLabel
                        inputName="email_id"
                        title="Email ID"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="email_id"
                        className={
                            mode === "edit" || mode === "view"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{ marginBottom: "2rem" }}
                        inputValue={computedData?.email_id || " "}
                        tabIndex={mode === "add" ? 1 : 2}
                        readOnly={mode === "add" ? false : true}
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

export default AddEditIRCTCPage;
