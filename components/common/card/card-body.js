import classes from "./card.module.css";

function CardBody({ children, ...restProps }) {
    return (
        <div className={classes["card-body"]} {...restProps}>
            {children}
        </div>
    );
}

export default CardBody;
