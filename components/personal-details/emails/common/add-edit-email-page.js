import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import TwoColumnContainer from "@/components/common/container/2-col-container";

import AddEmailDetailsForm from "../add/add-email-details-form";
import EditEmailDetailsForm from "../edit/edit-email-details-form";

const AddEditEmailPage = ({ data: computedData, item, mode }) => {
    const componentMap = {
        add: AddEmailDetailsForm,
        edit: EditEmailDetailsForm,
    };

    const Component = componentMap[mode];

    return (
        <RowContainer>
            <Component key="1" item={item} initialData={computedData}>
                <TwoColumnContainer>
                    <TheLabel
                        inputName="entity"
                        title="Email Service Provider"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="entity"
                        inputValue={computedData?.entity || " "}
                        className={
                            mode === "edit"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                            textTransform: "capitalize",
                        }}
                        tabIndex={mode === "add" ? 1 : 0}
                        readOnly={mode === "add" ? false : true}
                    />

                    <TheLabel
                        inputName="email_id"
                        title="Email Id"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="email_id"
                        inputValue={computedData?.email_id || " "}
                        inputType="email"
                        className={
                            mode === "edit"
                                ? classes["input-disabled"]
                                : classes["input-enabled"]
                        }
                        style={{
                            marginBottom: "2rem",
                        }}
                        tabIndex={mode === "add" ? 1 : 2}
                        readOnly={mode === "add" ? false : true}
                    />

                    <TheLabel
                        inputName="password"
                        title="Email Password"
                        className={classes["edit-label"]}
                    />
                    <TheInput
                        inputName="password"
                        className={classes["input-enabled"]}
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 2 : 3}
                        inputValue={computedData?.password || " "}
                    />
                    <input
                        value={computedData?.id ?? 0}
                        name="id"
                        hidden
                        readOnly
                    />
                </TwoColumnContainer>
            </Component>
        </RowContainer>
    );
};

export default AddEditEmailPage;
