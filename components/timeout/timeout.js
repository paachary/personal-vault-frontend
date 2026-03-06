// components/IdleTimer.js (Client Component)
"use client";
import { useEffect, useRef } from "react";

export default function IdleTimer({ children }) {
    const isLoggedOut = useRef(false); // Flag to prevent multiple logouts
    const timerRef = useRef(null); // Ref to store the timer ID

    useEffect(() => {
        const handleTimeout = () => {
            if (!isLoggedOut.current) {
                isLoggedOut.current = true; // Set the flag to true
                window.dispatchEvent(new Event("user-logout")); // Emit custom event
            }
        };

        const resetTimer = () => {
            if (isLoggedOut.current) return; // Prevent resetting the timer after logout
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(handleTimeout, 1000 * 60 * 15); // 15-minute timeout
        };

        // Events that reset the timer
        const events = [
            "mousedown",
            "mousemove",
            "keypress",
            "scroll",
            "touchstart",
        ];

        // Attach event listeners
        events.forEach((event) => window.addEventListener(event, resetTimer));

        // Initialize timer
        resetTimer();

        // Cleanup on unmount
        return () => {
            clearTimeout(timerRef.current);
            events.forEach((event) =>
                window.removeEventListener(event, resetTimer)
            );
        };
    }, []);

    return <>{children}</>;
}
