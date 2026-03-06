import classes from "./container.module.css";

export default function TwoColumnContainer({ children, ...restProps }) {
    return (
        <div className={classes["column-2-container"]} {...restProps}>
            {children}
        </div>
    );
}
