"use client";

import Image from "next/image";
import Link from "next/link";

import classes from "./styles.module.css";
import { usePathname } from "next/navigation";

function ItemLink({ href, item }) {
    const pathName = usePathname();

    const isActive = pathName === href;

    return (
        <>
            <Link
                href={href}
                className={
                    isActive
                        ? `${classes["item-list"]} ${classes["active"]}`
                        : `${classes["item-list"]}`
                }
            >
                <span className={classes["item-img"]}>
                    <Image
                        src={"/" + item + ".png"}
                        width={40}
                        height={25}
                        alt="Image"
                    />
                </span>
                <span
                    className={
                        isActive
                            ? `${classes["item"]} ${classes["active-text"]}`
                            : `${classes["item"]}`
                    }
                >
                    {item}
                </span>
            </Link>
        </>
    );
}

export default ItemLink;
