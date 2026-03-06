import RowContainer from "@/components/common/container/row-container";
import classes from "../details.module.css";
import TwoColumnContainer from "@/components/common/container/2-col-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

function AadhaarDetailsPage({ data }) {
    return (
        <RowContainer>
            <TwoColumnContainer>
                <TheLabel inputName="aadhaarNumber" title="Aadhaar Number" />

                <TheInput
                    inputName="aadhaarNumber"
                    inputValue={data[0]?.aadhaar_number || "Not Entered Yet"}
                    disabled
                    className={classes["input"]}
                />
            </TwoColumnContainer>
            <TwoColumnContainer>
                <TheLabel inputName="issue_date" title="Issue Date" />

                <TheInput
                    inputName="issue_date"
                    inputValue={data[0]?.issue_date || "Not Entered Yet"}
                    disabled
                    className={classes["input"]}
                />
            </TwoColumnContainer>
        </RowContainer>
    );
}

export default AadhaarDetailsPage;
