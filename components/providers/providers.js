"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";

import { store } from "@/store";
import AuthCheck from "@/components/auth/authCheck";
import { queryClient } from "@/lib/queryClient";
import IdleTimer from "../timeout/timeout";
import { authActions } from "@/store/auth";

function InnerProviders({ children }) {
    const router = useRouter();

    useEffect(() => {
        const handleLogout = () => {
            store.dispatch(authActions.logout());

            setTimeout(() => {
                router.replace("/login");
            }, 0);
        };

        window.addEventListener("user-logout", handleLogout);

        return () => {
            window.removeEventListener("user-logout", handleLogout);
        };
    }, [router]);

    return <AuthCheck>{children}</AuthCheck>;
}

function Providers({ children }) {
    return (
        <IdleTimer>
            <QueryClientProvider client={queryClient}>
                <Provider store={store}>
                    <InnerProviders>{children}</InnerProviders>
                </Provider>
            </QueryClientProvider>
        </IdleTimer>
    );
}

export default Providers;
