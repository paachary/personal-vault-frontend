"use client";
import { useAppSelector } from "@/hooks/hooks";
import { redirect, usePathname } from "next/navigation";
import { useEffect } from "react";

function AuthCheck({ children }) {
    const currentPath = usePathname();
    const isAuthenticated = useAppSelector(
        (state) => state.auth.isAuthenticated
    );
    useEffect(() => {
        if (
            !isAuthenticated &&
            currentPath !== "/login" &&
            currentPath !== "/register"
        ) {
            return redirect("/login");
        }
    }, [isAuthenticated, currentPath]);

    return <>{children}</>;
}
export default AuthCheck;
