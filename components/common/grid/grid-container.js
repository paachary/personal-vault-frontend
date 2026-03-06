import classes from "./grid.module.css";

function GridContainer({ children, ...restProps }) {
    return (
        <div className={classes["grid-container"]} {...restProps}>
            {children}
        </div>
    );
}

export default GridContainer;
