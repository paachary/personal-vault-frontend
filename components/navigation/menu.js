import { useAppSelector } from "@/hooks/hooks";
import MenuItem from "./menu-item";
import classes from "./styles.module.css";

function Menu({ loggedInUser }) {
    const isAdmin = useAppSelector((state) => state.auth.isAdmin);

    const totalMenuItems = [
        ...useAppSelector((state) => state.common.menuItems),
        { id: 8, title: loggedInUser, href: "/user", admin: false },
        { id: 9, title: loggedInUser, href: "/user", admin: true },
    ];

    const menuItems = totalMenuItems.filter((menu) => {
        return menu.admin === isAdmin;
    });

    menuItems.sort((a, b) => a.id - b.id);

    return (
        <menu>
            <nav className={classes["navbar"]}>
                <ul className={classes["nav-list"]}>
                    {menuItems?.map((item) => (
                        <li key={item.id} className={classes["nav-item"]}>
                            <MenuItem item={item} />
                        </li>
                    ))}
                </ul>
            </nav>
        </menu>
    );
}

export default Menu;
