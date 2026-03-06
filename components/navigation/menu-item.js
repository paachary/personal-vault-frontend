import classes from "./styles.module.css";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuItem({ item }) {
    const pathName = usePathname();

    const isActive = pathName === item.href;

    return (
        <>
            <Link
                href={item.href}
                className={
                    isActive
                        ? `${classes["nav-link"]} ${classes["active"]}`
                        : `${classes["nav-link"]}`
                }
            >
                {item.title}
            </Link>
        </>
    );
}
