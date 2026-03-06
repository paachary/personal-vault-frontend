"use server";

import { serverAction } from "../actions";

export async function addPRANDetails({ formData, token }) {
    return await serverAction("add", formData, token, "pran", null);
}

export async function updatePRANDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "pran", initialData);
}

export async function deletePRANDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "pran", null);
}
