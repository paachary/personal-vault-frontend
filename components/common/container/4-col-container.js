import classes from "./container.module.css";

export default function FourColumnContainer({ children, ...restProps }) {
    return (
        <div className={classes["column-4-container"]} {...restProps}>
            {children}
        </div>
    );
}
