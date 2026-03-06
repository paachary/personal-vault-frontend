import classes from "./grid.module.css";

function GridForm({ children }) {
    return (
        <>
            <div className={classes["grid-form"]}>{children}</div>
        </>
    );
}

export default GridForm;
