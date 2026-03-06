"use server";

import Api from "@/lib/Api";

export async function verifyMFACode(formData) {
    const mfaData = {
        email_id: formData.get("email_id"),
        user_name: formData.get("user_name"),
        code: formData.get("code"),
    };

    try {
        const response = await Api().post("/verify-mfa", mfaData);

        return {
            success: true,
            message: "Verification successful",
        };
    } catch (error) {
        console.error("Verify MFA code error:", error);
        return {
            success: false,
            error: ["Verification failed. Please try again."],
        };
    }
}
