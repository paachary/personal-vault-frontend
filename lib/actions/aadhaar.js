"use server";

import { serverAction } from "../actions";

export async function addAadhaarDetails({ formData, token }) {
    return await serverAction("add", formData, token, "aadhaar", null);
}

export async function updateAadhaarDetails({ formData, token, initialData }) {
    return await serverAction(
        "update",
        formData,
        token,
        "aadhaar",
        initialData,
    );
}

export async function deleteAadhaarDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "aadhaar", null);
}
