"use server";

import { serverAction } from "../actions";

export async function addMutualFundDetails({ formData, token }) {
    const folioNumber = formData.get("folio_number");
    formData.set("folio_number", folioNumber.trim());

    const fundName = formData.get("fund_name");
    formData.set("fund_name", fundName.toLocaleUpperCase().trim());

    const userId = formData.get("user_id");
    formData.set("user_id", userId.trim());

    return await serverAction("add", formData, token, "mf", null);
}

export async function updateMutualFundDetails({
    formData,
    token,
    initialData,
}) {
    return await serverAction("update", formData, token, "mf", initialData);
}

export async function deleteMutualFundDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "mf", null);
}
