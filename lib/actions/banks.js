"use server";

import { serverAction } from "../actions";

export async function addBankDetails({ formData, token }) {
    const bankName = formData.get("bank_name");
    formData.set("bank_name", bankName.toLocaleUpperCase().trim());

    return await serverAction("add", formData, token, "bank", null);
}

export async function updateBankDetails({ formData, token, initialData }) {
    return await serverAction("update", formData, token, "bank", initialData);
}

export async function deleteBankDetails({ formData, token }) {
    return await serverAction("delete", formData, token, "bank", null);
}
