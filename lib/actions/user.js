"use server";

import Api from "@/lib/Api";
import { serverAction } from "../actions";
import { formDataToObject } from "@/util/validate-object";
import { sendMFAEmail } from "../email/mfa-utils";

function commonErrorMsg(errorMsg, error) {
    let errorMessage = errorMsg;

    if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
    } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
        // } else if (error?.errors[0]?.code) {
        //     errorMessage = error?.errors[0]?.code;
    } else if (error.message) {
        errorMessage = error.message;
    }

    // Return error object instead of throwing
    return {
        success: false,
        error: [errorMessage],
        message: null,
        token: null,
        user_data: null,
        user_address: null,
    };
}

function isInvalidText(text) {
    return (
        !text ||
        typeof text !== "string" ||
        text.replace(/<[^>]*>?/gm, "").trim() === "" ||
        text.length === 0
    );
}

function userResponseData(response) {
    const userData = {
        mfa_code: response.data.mfa_code,
        user_name: response.data.result.user_name,
        first_name: response.data.result.first_name,
        last_name: response.data.result.last_name,
        email: response.data.result.email,
        password: response.data.result.password,
        date_of_birth: response.data.result.date_of_birth,
        mobile_number: response.data.result.mobile_number,
        is_admin:
            response.data.result.is_admin === "" ||
            response.data.result.is_admin === undefined
                ? "N"
                : response.data.result.is_admin,
    };

    return {
        message: response.data.message,
        error: null,
        token: response.data.token,
        success: true,
        user_data: userData,
        user_address: response.data.result.address,
    };
}

export async function login(formData) {
    const loginData = {
        user_name: formData.get("user_name").toLocaleUpperCase(),
        password: formData.get("password"),
    };
    if (
        isInvalidText(loginData.user_name) ||
        isInvalidText(loginData.password) ||
        loginData.password.length < 8 ||
        loginData.password.length > 20
    ) {
        // Return error object instead of throwing
        return {
            success: false,
            error: [
                "Invalid username or password. Password must be between 8 and 20 characters.",
            ],
            message: null,
            token: null,
            user_data: null,
            user_address: null,
        };
    }
    // Add authentication logic here

    try {
        const loginResponse = await Api().post("/login", loginData);

        try {
            const mfaResponse = await Api().post("/request-mfa", {
                email_id: loginResponse.data.result.email,
                user_name: loginResponse.data.result.user_name,
            });
            loginResponse.data.mfa_code = mfaResponse.data.mfa_code;

            await sendMFAEmail(
                loginResponse.data.result.email,
                mfaResponse.data.mfa_code,
                loginData.user_name
            );
        } catch (error) {
            return commonErrorMsg(
                `Login failed. Please check your credentials and try again.`,
                error
            );
        }
        return userResponseData(loginResponse);
    } catch (error) {
        return commonErrorMsg(
            `Login failed. Please check your credentials and try again.`,
            error
        );
    }
}

export async function register(formData) {
    const registrationData = {
        user_name: formData.get("user_name").toLocaleUpperCase().trim(),
        first_name: formData.get("first_name").toLocaleUpperCase().trim(),
        last_name: formData.get("last_name").toLocaleUpperCase().trim(),
        email: formData.get("email"),
        password: formData.get("password"),
        date_of_birth: formData.get("date_of_birth"),
        mobile_number: formData.get("mobile_number"),
        is_admin: formData.get("is_admin"),
        address: {
            street: formData.get("street").toLocaleUpperCase().trim(),
            city: formData.get("city").toLocaleUpperCase().trim(),
            state: formData.get("state").toLocaleUpperCase().trim(),
            postal_code: formData.get("postal_code"),
            country: formData.get("country").toLocaleUpperCase().trim(),
        },
    };

    if (
        isInvalidText(registrationData.user_name) ||
        isInvalidText(registrationData.first_name) ||
        isInvalidText(registrationData.last_name) ||
        isInvalidText(registrationData.email) ||
        isInvalidText(registrationData.password) ||
        registrationData.password.length < 8 ||
        registrationData.password.length > 20
    ) {
        return {
            success: false,
            error: [
                "Registration failed. Please ensure all fields are filled correctly. Password must be between 8 and 20 characters.",
            ],
            message: null,
            token: null,
            user_data: null,
            user_address: null,
        };
    }
    try {
        const response = await Api().post("/register-user", registrationData);
        try {
            const mfaResponse = await Api().post("/request-mfa", {
                email_id: registrationData.email,
                user_name: registrationData.user_name,
            });
            response.data.mfa_code = mfaResponse.data.mfa_code;

            await sendMFAEmail(
                registrationData.email,
                mfaResponse.data.mfa_code,
                registrationData.user_name
            );
        } catch (error) {
            return commonErrorMsg(
                "Registration failed. Please try again.",
                error
            );
        }
        return userResponseData(response);
    } catch (error) {
        console.error("Registration API error:", error);
        return commonErrorMsg("Registration failed. Please try again.", error);
    }
}

export async function updateUserDetails({ formData, token, initialData }) {
    formData.set(
        "address.street",
        formData.get("address.street").toLocaleUpperCase()
    );
    formData.set(
        "address.city",
        formData.get("address.city").toLocaleUpperCase()
    );
    formData.set(
        "address.country",
        formData.get("address.country").toLocaleUpperCase()
    );
    formData.set(
        "address.state",
        formData.get("address.state")?.toLocaleUpperCase()
    );
    const userObject = formDataToObject(formData);

    return await serverAction(
        "update",
        userObject,
        token,
        "user-details",
        initialData
    );
}

export async function updateUserPassword({ formData, token }) {
    return await serverAction("update", formData, token, "user-password", null);
}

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

export async function getAllUsersData(token) {
    try {
        if (token && token.length > 0) {
            const response = await Api(token).get("/all-users");

            return response.data.result;
        }
    } catch (error) {
        return {
            message: "Failed to retrieve personal details.",
            error: error,
        };
    }
}
