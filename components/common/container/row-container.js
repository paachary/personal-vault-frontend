import classes from "./container.module.css";

export default function RowContainer({ children, ...restProps }) {
    return (
        <div className={classes["row-container"]} {...restProps}>
            {children}
        </div>
    );
}
