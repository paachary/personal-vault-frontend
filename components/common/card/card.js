import classes from "./card.module.css";

function Card({ children, ...restProps }) {
    return (
        <div className={classes["card"]} {...restProps}>
            {children}
        </div>
    );
}

export default Card;
