import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isAuthenticated: false,
        isAdmin: false,
        userData: null,
        userAddress: null,
        token: null,
    },
    reducers: {
        setUserData(state, action) {
            state.userData = {
                user_name: action.payload.user_name,
                first_name: action.payload.first_name,
                last_name: action.payload.last_name,
                email: action.payload.email,
                date_of_birth: action.payload.date_of_birth,
                mobile_number: action.payload.mobile_number,
                is_admin:
                    state.userData?.is_admin === undefined ||
                    state.userData?.is_admin === ""
                        ? "N"
                        : state.userData?.is_admin,
            };
            state.userAddress = action.payload.address;
            state.isAdmin = state.userData?.is_admin === "Y";
        },
        login(state, action) {
            state.isAuthenticated = true;
            state.userData = action.payload.user_data;
            state.userData.is_admin =
                action.payload.user_data?.is_admin === undefined ||
                action.payload.user_data?.is_admin === ""
                    ? "N"
                    : action.payload.user_data?.is_admin;
            state.userAddress = action.payload.user_address;
            state.token = action.payload.token;

            state.isAdmin = action.payload.user_data?.is_admin === "Y";
        },
        logout(state, action) {
            state.isAuthenticated = false;
            state.userData = null;
            state.userAddress = null;
            state.token = null;
        },

        setIsAdmin(state, action) {
            state.isAdmin = action.payload;
        },
    },
});
export const authActions = authSlice.actions;

export default authSlice.reducer;
