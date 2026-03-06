"use client";

import classes from "./styles.module.css";

import Menu from "./menu";
import HeaderPage from "../header/header";

import { useAppSelector } from "@/hooks/hooks";

function Navigation({ children }) {
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );

    const loggedInUser = useAppSelector(
        (state) => state.auth.userData?.user_name
    );

    let content = "";

    if (isAuthenticated) {
        content = (
            <nav className={classes["nav-container"]}>
                <HeaderPage />
                <Menu loggedInUser={loggedInUser} />
                {children}
            </nav>
        );
    }
    return <>{content}</>;
}

export default Navigation;
