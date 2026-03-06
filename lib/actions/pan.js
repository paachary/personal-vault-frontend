"use server";

import { serverAction } from "../actions";

export async function addPANDetails({ formData, token }) {
    const panNumber = formData?.get("pan_number");
    formData.set("pan_number", panNumber.toLocaleUpperCase().trim());
    return await serverAction("add", formData, token, "pan", null);
}

export async function updatePANDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "pan", initialData);
}

export async function deletePANDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "pan", null);
}
