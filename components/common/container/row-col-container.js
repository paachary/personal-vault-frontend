import classes from "./container.module.css";

export default function RowColContainer({ children, ...restProps }) {
    return (
        <div className={classes["row-col-container"]} {...restProps}>
            {children}
        </div>
    );
}
