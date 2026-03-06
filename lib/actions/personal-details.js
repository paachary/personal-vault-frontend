"use server";

import Api from "@/lib/Api";

export async function getPersonalDetails(token) {
    // Logic to get personal details goes here
    try {
        if (token && token.length > 0) {
            const response = await Api(token).get("/");
            return response.data.result;
        }
    } catch (error) {
        return {
            message: "Failed to retrieve personal details.",
            error: error,
        };
    }
}
