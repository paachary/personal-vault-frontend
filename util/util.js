import { validateDate, verifyDatesValidity } from "./validate-date";
import { validateEmail } from "./validate-email";
import { getObject } from "./validate-object";
import { passwordMatchValidator, validatePassword } from "./validate-password";
import { validateText } from "./validate-text";
import { validateUserId } from "./validate-userid";

export const __validateInputs = (...input) => {
    const allErrors = [];

    input.forEach((field) => {
        let fieldErrors = [];
        switch (field.type) {
            case "password":
                fieldErrors = validatePassword(field.name, field.password);
                break;
            case "user_name":
                fieldErrors = validateUserId(field.name, field.user_name);
                break;
            case "email":
                fieldErrors = validateEmail(field.name, field.email);
                break;
            case "text":
                fieldErrors = validateText(
                    field.name,
                    field.value,
                    field.min,
                    field.max,
                    field.regex,
                    field.spaces,
                );
                break;
            case "date":
                fieldErrors = validateDate(field.name, field.value);
                break;
            // Add more cases as needed
            case "password_match":
                fieldErrors = passwordMatchValidator(
                    field.password,
                    field.confirmPassword,
                );
                break;
            case "dates_validity":
                fieldErrors = verifyDatesValidity(
                    field.issueDt,
                    field.expiryDt,
                );
                break;
            default:
                break;
        }
        if (fieldErrors.length > 0) {
            allErrors.push(...fieldErrors);
        }
    });

    return allErrors;
};

export function formatDateNoDelimiters(date) {
    const yyyy = date.getFullYear().toString();
    const mm = (date.getMonth() + 1).toString().padStart(2, "0");
    const dd = date.getDate().toString().padStart(2, "0");

    return yyyy + mm + dd; // => YYYYMMDD
}

export const getReportsData = (details, miscData, items, itemsList) => {
    const newItems = { ...items };
    const newPersonalDetails = { ...details };

    const newItemsList = itemsList.filter((item) => item !== "Misc");

    delete newItems.Misc;

    miscData?.map((i) => {
        newItemsList.push(i.description);
        newPersonalDetails[i.description] = [getObject(i)];
        newItems[i.description] = {
            component: i.description,
        };
    });

    return [newItems, newItemsList, newPersonalDetails];
};
