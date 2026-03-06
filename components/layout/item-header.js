import classes from "./layout.module.css";

function ItemHeaderPage({ item, children }) {
    return <h1 className={classes["item-header-title"]}>{item} Details</h1>;
}

export default ItemHeaderPage;
