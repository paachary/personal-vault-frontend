import classes from "./card.module.css";

function CardHeader({ children, ...restProps }) {
    return (
        <div className={classes["card-header"]} {...restProps}>
            {children}
        </div>
    );
}

export default CardHeader;
