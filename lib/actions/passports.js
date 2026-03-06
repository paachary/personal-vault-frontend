"use server";

import { serverAction } from "../actions";

export async function addPassportDetails({ formData, token }) {
    formData.set(
        "passport_number",
        formData.get("passport_number").trim().toLocaleUpperCase(),
    );

    formData.set(
        "issuer_country",
        formData.get("issuer_country").trim().toLocaleUpperCase(),
    );

    formData.set("user_id", formData.get("user_id").trim().toLocaleUpperCase());

    return await serverAction("add", formData, token, "passport", null);
}

export async function updatePassportDetails({ formData, token, initialData }) {
    return await serverAction(
        "update",
        formData,
        token,
        "passport",
        initialData,
    );
}

export async function deletePassportDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "passport", null);
}
