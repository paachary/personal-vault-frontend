import RowContainer from "@/components/common/container/row-container";
import classes from "../details.module.css";
import TwoColumnContainer from "@/components/common/container/2-col-container";
import TheLabel from "@/components/common/input/the-label";
import TheInput from "@/components/common/input/the-input";

function PRANDetailsPage({ data }) {
    return (
        <RowContainer>
            <TwoColumnContainer>
                <TheLabel inputName="pranNumber" title="PRAN Number" />

                <TheInput
                    inputName="pranNumber"
                    inputValue={data[0]?.pran_number || "Not Entered Yet"}
                    disabled
                    className={classes["input"]}
                />
            </TwoColumnContainer>
            <TwoColumnContainer style={{ gridTemplateColumns: "100px 400px" }}>
                <TheLabel inputName="password" title="Password" />

                <TheInput
                    inputName="issue_date"
                    inputValue={data[0]?.password || "Not Entered Yet"}
                    disabled
                    className={classes["input"]}
                />
            </TwoColumnContainer>
        </RowContainer>
    );
}

export default PRANDetailsPage;
