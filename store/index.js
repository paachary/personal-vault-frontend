import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./auth";
import detailsReducer from "./details";
import commonReducer from "./common";

export const makeStore = () => {
    return configureStore({
        reducer: {
            auth: authReducer,
            details: detailsReducer,
            common: commonReducer,
        },
    });
};

// export default store;

// Define types for the store
export const store = makeStore();
export const AppStore = typeof store;
export const RootState = typeof store.getState;
export const AppDispatch = typeof store.dispatch;
