import classes from "@/app/reports/report.module.css";

import ButtonComponent from "../common/button/button";
import { exportToWord } from "@/lib/export-to-word";

export default function ExportToWord({ newItems, userDocument }) {
    return (
        <div className={`btn-container ${classes["report-background"]} `}>
            <ButtonComponent
                btnType="cancel"
                title="Export to Word"
                style={{
                    width: "16rem",
                    fontSize: "1.4rem",
                    border: "0.5rem solid black",
                }}
                onClick={() => exportToWord(newItems, userDocument)}
            ></ButtonComponent>
        </div>
    );
}
