import { stripIdFromArrays } from "@/util/validate-object";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    personalDetails: null,
    items: {
        PAN: { display: false, component: "pan_details" },
        Aadhaar: { display: false, component: "aadhaar_details" },
        PRAN: { display: false, component: "pran_details" },
        Banks: {
            display: false,
            component: "bank_details",
            multi: "yes",
            pk: "id",
        },
        Emails: {
            display: false,
            component: "emails",
            multi: "yes",
            pk: "id",
        },
        MFs: {
            display: false,
            component: "mutual_funds",
            multi: "yes",
            pk: "id",
        },
        Passports: {
            display: false,
            component: "passport_details",
            multi: "yes",
            pk: "id",
        },
        IRCTC: {
            display: false,
            component: "irctc_details",
            multi: "yes",
            pk: "id",
        },
        Misc: {
            display: false,
            component: "misc_details",
            multi: "yes",
            pk: "id",
        },
    },
    itemsList: [],
    selectedItem: "",
    emails: [],
    selectedEmail: {},
    newPersonalDetails: {},
    newItemsList: [],
    newItems: {},
    usersData: {},
};

const detailsSlice = createSlice({
    name: "details",
    initialState,
    reducers: {
        showItem(state, action) {
            const obj = state.items;
            const key = action.payload.item;

            Object.keys(obj).forEach((k) => {
                obj[k].display = k === key; // true for the selected key, false for others
            });
        },
        setPersonalDetails(state, action) {
            state.personalDetails = action.payload;
        },
        getSelectedItem(state) {
            state.selectedItem = Object.keys(state.items).filter(
                (key) => state.items[key].display === true
            )[0];
        },
        setItemsList(state) {
            state.itemsList = Object.keys(state.items);
        },
        setEmails(state, action) {
            state.emails = action.payload;
        },
        setEmail(state, action) {
            const email_id = action.payload;

            state.selectedEmail = state.emails.find(
                (email) => email.email_id === email_id
            );
        },
        setNewPersonalData(state, action) {
            state.newPersonalDetails = action.payload;

            const itemslist = Object.keys(state.items).map(
                (key) => state.items[key].component
            );

            state.newPersonalDetails = stripIdFromArrays(
                itemslist,
                state.newPersonalDetails
            );
        },
        setNewItemsList(state, action) {
            state.newItemsList = action.payload;
        },
        setNewItems(state, action) {
            state.newItems = action.payload;
        },
        setUsersData(state, action) {
            state.usersData = action.payload;
        },
    },
});
export const detailsActions = detailsSlice.actions;
export default detailsSlice.reducer;
