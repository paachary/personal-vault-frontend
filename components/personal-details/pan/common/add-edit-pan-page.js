import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TwoColumnContainer from "@/components/common/container/2-col-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

import AddPANDetailsForm from "../add/add-pan-details-form";
import EditPANDetailsForm from "../edit/edit-pan-details-form";

const AddEditPanPage = ({ data, item, mode }) => {
    const componentMap = {
        add: AddPANDetailsForm,
        edit: EditPANDetailsForm,
    };
    const Component = componentMap[mode];

    return (
        <RowContainer>
            <Component key="1" item={item} initialData={data}>
                <TwoColumnContainer
                    style={{ gridTemplateColumns: "350px 300px" }}
                >
                    <TheLabel
                        inputName="pan_number"
                        title="Permanent Account Number (PAN)"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="pan_number"
                        inputValue={data?.pan_number || " "}
                        className={
                            mode === "edit"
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
                        inputName="issue_date"
                        title="Issue Date"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="issue_date"
                        className={classes["input-enabled"]}
                        style={{ marginBottom: "2rem" }}
                        type="date"
                        tabIndex={mode === "add" ? 2 : 1}
                        inputValue={data?.issue_date || " "}
                    />
                    <TheLabel
                        inputName="password"
                        title="Password"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="password"
                        className={classes["input-enabled"]}
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 3 : 2}
                        inputValue={data?.password || " "}
                    />
                    <input value={data?.id ?? 0} name="id" hidden readOnly />
                </TwoColumnContainer>
            </Component>
        </RowContainer>
    );
};

export default AddEditPanPage;
