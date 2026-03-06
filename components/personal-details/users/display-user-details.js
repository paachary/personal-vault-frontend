import classes from "@/components/personal-details/details.module.css";

import RowColContainer from "@/components/common/container/row-col-container";
import TwoColumnContainer from "@/components/common/container/2-col-container";
import RowContainer from "@/components/common/container/row-container";
import TheInput from "@/components/common/input/the-input";
import TheLabel from "@/components/common/input/the-label";

export default function DisplayUserDetailsPage({
    userName,
    fullName,
    email,
    mobileNumber,
    children,
}) {
    return (
        <RowColContainer>
            {children}
            <RowContainer>
                <TwoColumnContainer>
                    <TheLabel inputName="user_name" title="User Name" />

                    <TheInput
                        inputName="user_name"
                        inputValue={userName}
                        disabled
                        className={classes["input"]}
                    />
                </TwoColumnContainer>
                <TwoColumnContainer
                    style={{ gridTemplateColumns: "100px 200px" }}
                >
                    <TheLabel inputName="name" title="Name" />
                    <span>
                        <TheInput
                            inputName="name"
                            inputValue={fullName}
                            disabled
                            className={classes["input"]}
                        />
                    </span>
                </TwoColumnContainer>
            </RowContainer>
            <RowContainer className={classes["margin"]}>
                <TwoColumnContainer
                    style={{
                        gridTemplateColumns: "250px 290px",
                    }}
                >
                    <TheLabel inputName="email" title="Email" />

                    <TheInput
                        inputName="email"
                        inputValue={email}
                        disabled
                        className={classes["input"]}
                    />
                </TwoColumnContainer>
            </RowContainer>
            <RowContainer className={classes["margin"]}>
                <TwoColumnContainer>
                    <TheLabel inputName="mobileNumber" title="Mobile Number" />

                    <TheInput
                        inputName="mobileNumber"
                        inputValue={mobileNumber}
                        disabled
                        className={classes["input"]}
                    />
                </TwoColumnContainer>
            </RowContainer>
        </RowColContainer>
    );
}
