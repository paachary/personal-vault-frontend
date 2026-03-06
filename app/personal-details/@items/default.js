"use client";
import classes from "./styles.module.css";
import { useAppSelector } from "@/hooks/hooks";

import ItemList from "./items-list";

function ItemsSideBar({}) {
    const itemsList = useAppSelector((state) => state.details.itemsList);

    return (
        <div className={classes["items-list-container"]}>
            <h2 className={classes["items-title"]}>Items</h2>
            <ul className={classes["items-lists"]}>
                <ItemList itemsList={itemsList} />
            </ul>
        </div>
    );
}

export default ItemsSideBar;
