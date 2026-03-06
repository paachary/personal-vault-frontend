import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: {
        message: undefined,
        success: undefined,
        error: undefined,
    },
    redirectURL: "/personal-details",
    menuItems: [
        { id: 1, title: "Home", href: "/", admin: false },
        { id: 2, title: "Details", href: "/personal-details", admin: false },
        { id: 3, title: "Reports", href: "/reports", admin: false },
        { id: 10, title: "Logout", href: "/login", admin: false },

        { id: 5, title: "Home", href: "/admin", admin: true },
        { id: 6, title: "Reports", href: "/reports-admin", admin: true },
        { id: 11, title: "Logout", href: "/login", admin: true },
    ],
};

const commonSlice = createSlice({
    name: "common",
    initialState,
    reducers: {
        setStatus(state, action) {
            state.status = action.payload;
        },
        resetStatus(state) {
            state.status = {
                message: undefined,
                success: undefined,
                error: undefined,
            };
        },
        setRedirectURL(state, action) {
            state.redirectURL = action.payload;
        },
    },
});

export const commonActions = commonSlice.actions;
export default commonSlice.reducer;
