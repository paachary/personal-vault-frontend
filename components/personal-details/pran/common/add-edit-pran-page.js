import classes from "@/components/personal-details/details.module.css";

import RowContainer from "@/components/common/container/row-container";
import TwoColumnContainer from "@/components/common/container/2-col-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";
import AddPRANDetailsForm from "../add/add-pran-details-form ";
import EditPRANDetailsForm from "../edit/edit-pran-details-form";

const AddEditPRANPage = ({ data, item, mode }) => {
    const componentMap = {
        add: AddPRANDetailsForm,
        edit: EditPRANDetailsForm,
    };
    const Component = componentMap[mode];

    return (
        <RowContainer>
            <Component key="1" item={item} initialData={data}>
                <TwoColumnContainer
                    style={{ gridTemplateColumns: "350px 300px" }}
                >
                    <TheLabel
                        inputName="pran_number"
                        title="PRAN Number"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="pran_number"
                        inputValue={data?.pran_number || " "}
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
                        inputName="password"
                        title="Password"
                        className={classes["edit-label"]}
                    />

                    <TheInput
                        inputName="password"
                        className={classes["input-enabled"]}
                        style={{ marginBottom: "2rem" }}
                        tabIndex={mode === "add" ? 2 : 1}
                        inputValue={data?.password || " "}
                    />
                    <input value={data?.id ?? 0} name="id" hidden readOnly />
                </TwoColumnContainer>
            </Component>
        </RowContainer>
    );
};

export default AddEditPRANPage;
