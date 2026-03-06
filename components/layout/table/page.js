import styles from "./page.module.css";
import { capitalize, transformStr } from "@/util/validate-text";

export default function TableData({ data }) {
    return (
        <>
            <table className={styles.table} border="1" cellPadding={8}>
                <thead>
                    <tr className={styles.tr}>
                        {data &&
                            Object.keys(data[0]).map((key) => (
                                <th key={key} className={styles.th}>
                                    {transformStr(key, "_", " ", capitalize)}
                                </th>
                            ))}
                    </tr>
                </thead>

                <tbody>
                    {data &&
                        data.map((row, index) => (
                            <tr key={index} className={styles.tr}>
                                {Object.values(row).map((value, i) => (
                                    <td key={i} className={styles.td}>
                                        {String(value)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    {!data && (
                        <tr style={{ border: "0" }}>
                            <td style={{ border: "0" }}>No Data Yet!</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </>
    );
}
