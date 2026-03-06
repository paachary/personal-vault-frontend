"use server";

import { serverAction } from "../actions";

export async function addIRCTCDetails({ formData, token }) {
    return await serverAction("add", formData, token, "irctc", null);
}

export async function updateIRCTCDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "irctc", initialData);
}

export async function deleteIRCTCDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "irctc", null);
}
