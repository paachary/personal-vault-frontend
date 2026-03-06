import { fields } from "./schema";
import { __validateInputs } from "./util";

// Expect the input in this format:

// [
//     {
//         user_name: value,
//         type: "user_name",
//     },
//     {
//         password:value,
//         type: "password",
//     },
// ]

export function validateInputs(formData) {
    const inputs = [{}];
    // Add validation logic here if needed
    const array = Array.from(formData.entries());
    array.map(([key, value]) => {
        // Example validation: Check for empty strings
        if (key.includes("password")) {
            inputs.push({ type: "password", password: value, name: key });
        } else if (key.includes("email")) {
            inputs.push({ type: "email", email: value, name: key });
        } else if (
            (key.includes("user_name") ||
                key.includes("username") ||
                key.includes("login") ||
                key.includes("userid") ||
                key.includes("user_id")) &&
            !key.includes("pin")
        ) {
            inputs.push({ type: "user_name", user_name: value, name: key });
        } else if (key.includes("phone")) {
            inputs.push({ type: "phone", phone: value, name: key });
        } else if (
            key.includes("date") ||
            key.includes("dob") ||
            key.includes("dt")
        ) {
            inputs.push({ type: "date", value, name: key });
        } else {
            inputs.push({
                type: "text",
                value,
                name: key,
                min: fields[key]?.min,
                max: fields[key]?.max,
                regex: fields[key]?.regex,
                space: fields[key]?.space,
            });
        }
    });
    const confirmPassword = formData.get("confirm_password");
    const enteredPassword = formData.get("password");

    if (confirmPassword !== undefined && enteredPassword !== undefined) {
        inputs.push({
            type: "password_match",
            password: enteredPassword,
            confirmPassword: confirmPassword,
        });
    }

    const issueDt = formData.get("issue_date");
    const expiryDt = formData.get("expiry_date");

    if (issueDt && expiryDt) {
        inputs.push({
            type: "dates_validity",
            issueDt,
            expiryDt,
        });
    }

    return __validateInputs(...inputs);
}
