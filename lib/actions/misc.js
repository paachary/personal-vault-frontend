"use server";

import { serverAction } from "../actions";

export async function addMiscDetails({ formData, token }) {
    formData.set(
        "type_code",
        formData.get("type_code").trim().toLocaleUpperCase(),
    );

    formData.set("key_1", formData.get("key_1").trim().toLocaleUpperCase());

    formData.set("key_2", formData.get("key_2").trim().toLocaleUpperCase());

    return await serverAction("add", formData, token, "misc", null);
}

export async function updateMiscDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "misc", initialData);
}

export async function deleteMiscDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "misc", null);
}
