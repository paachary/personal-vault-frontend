import RowColContainer from "../container/row-col-container";
import styles from "./page.module.css";

import accordionStyles from "@/components/layout/accordion/styles.module.css";

export default function Accordion({
    customClasses,
    title,
    onClick,
    condition,
    children,
}) {
    const custom_col_container_styles = {
        width: "100dvh",
        overflowX: "scroll",
        marginBottom: "2rem",
    };

    return (
        <>
            <RowColContainer style={custom_col_container_styles}>
                <div
                    onClick={onClick}
                    className={`${styles["accordion-container"]} ${customClasses}`}
                >
                    {title}
                    <span
                        className={`${accordionStyles["arrow"]} ${
                            condition ? accordionStyles["rotate"] : undefined
                        }`}
                    >
                        <i className="fa-sharp fa-solid fa-chevron-down"></i>
                    </span>
                </div>
                {children}
            </RowColContainer>
        </>
    );
}
