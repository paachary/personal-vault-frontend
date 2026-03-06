import classes from "./card.module.css";

function CardFooter({ children, ...restProps }) {
    return (
        <div className={classes["card-footer"]} {...restProps}>
            {children}
        </div>
    );
}

export default CardFooter;
