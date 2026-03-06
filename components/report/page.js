import styles from "./report.module.css";

import Accordion from "../common/accordion/page";
import TableData from "../layout/table/page";

export default function Reports({ index, item, open, setOpen, fn, data }) {
    let evalData = data;

    if (fn !== undefined) evalData = fn(item);

    const toggle = (index) => {
        setOpen((prev) => prev.map((flag, i) => (i === index ? !flag : flag)));
    };

    let returnVal = (
        <>
            <Accordion
                customClasses={styles["title"]}
                onClick={() => toggle(index)}
                title={item}
                condition={open[index]}
            >
                {open[index] && !evalData && (
                    <div className="no-data">No Data Yet!</div>
                )}

                {open[index] && evalData && <TableData data={evalData} />}
            </Accordion>
        </>
    );

    return <>{returnVal}</>;
}
