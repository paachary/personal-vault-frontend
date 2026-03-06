import { validateText } from "./validate-text";

export const validateUserId = (name, userName) => {
    const errors = [];
    const err = validateText(name, userName, 8, 50, /^[a-zA-Z0-9_@.]+$/, false);
    if (err.length > 0) {
        errors.push(...err);
    }
    return errors;
};
