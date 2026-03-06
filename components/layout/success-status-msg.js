import classes from "./layout.module.css";

function SuccessStatusMsg({ status, status_type }) {
    return (
        <>
            {status && status[status_type] && (
                <div
                    className={
                        status_type === "success"
                            ? classes["success"]
                            : classes["warning"]
                    }
                >
                    <p>{status.message}</p>
                </div>
            )}
        </>
    );
}

export default SuccessStatusMsg;
