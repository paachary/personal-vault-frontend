import classes from "@/components/personal-details/details.module.css";

import TheLabel from "@/components/common/input/the-label";

import TheInput from "@/components/common/input/the-input";
import RowContainer from "@/components/common/container/row-container";
import TwoColumnContainer from "@/components/common/container/2-col-container";

function PanDetailsPage({ data, item }) {
    return (
        <>
            <RowContainer>
                <TwoColumnContainer>
                    <TheLabel
                        inputName="pan"
                        title="Permanent Account Number (PAN)"
                    />

                    <TheInput
                        inputName="pan"
                        inputValue={data[0]?.pan_number || "Not Entered Yet"}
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
            <RowContainer className={`${classes["margin"]}`}>
                <TwoColumnContainer>
                    <TheLabel inputName="password" title="Password" />

                    <TheInput
                        inputName="password"
                        inputValue={data[0]?.password || "Not Entered Yet"}
                        disabled
                        className={classes["input"]}
                    />
                </TwoColumnContainer>
            </RowContainer>
        </>
    );
}

export default PanDetailsPage;
