import classes from "./grid.module.css";

function GridFormContainer({ children }) {
    return (
        <>
            <div className={classes["form-container"]}>{children}</div>
        </>
    );
}

export default GridFormContainer;
