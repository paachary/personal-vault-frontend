"use server";

import { capitalize } from "@/util/validate-text";
import { serverAction } from "../actions";

export async function addEmailsDetails({ formData, token }) {
    const entity = formData.get("entity");
    formData.set("entity", capitalize(entity));
    formData.set("email_id", formData.get("email_id").trim());
    return await serverAction("add", formData, token, "email", null);
}

export async function updateEmailsDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "email", initialData);
}

export async function deleteEmailsDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "email", null);
}
