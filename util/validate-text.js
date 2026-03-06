import DOMPurify from "dompurify";

export const validateText = (name, text, min, max, regex, spaces = true) => {
    const errors = [];
    if (!text || text.trim() === "") {
        errors.push(`${name} field cannot be empty`);
    }
    if (min && text?.length < min) {
        errors.push(`${name} must be at least ${min} characters long`);
    }
    if (max && text?.length > max) {
        errors.push(`${name} cannot exceed ${max} characters`);
    }
    if (regex && !regex.test(text)) {
        errors.push(`Invalid ${name} format`);
    }
    if (!spaces && /\s/.test(text)) {
        errors.push(`${name} cannot contain spaces`);
    }

    // Add more text validations as needed
    return errors;
};

export function trimFormDataStrings(formData) {
    for (const [key, value] of formData.entries()) {
        if (typeof value === "string") {
            const sanitizedValue = DOMPurify.sanitize(value);
            formData.set(key, sanitizedValue.trim());
        }
    }
    return formData;
}

export function trimStringsInObject(obj) {
    if (Array.isArray(obj)) {
        return obj.map((item) => trimStringsInObject(item));
    } else if (typeof obj === "object" && obj !== null) {
        return Object.fromEntries(
            Object.entries(obj).map(([key, value]) => [
                key,
                trimStringsInObject(value),
            ])
        );
    } else if (typeof obj === "string") {
        const sanitizedValue = DOMPurify.sanitize(obj);
        return sanitizedValue.trim();
    }
    return obj;
}

export const transformStr = (str, delimiter, replaceValue, fn) => {
    const regex = new RegExp(delimiter, "g"); // replace ALL occurrences

    return str
        .replace(regex, replaceValue)
        .split(replaceValue)
        .map((item) => fn(item))
        .join(replaceValue);
};

export const capitalize = (str) => {
    const newStr = str?.toLocaleLowerCase();
    return `${newStr?.charAt(0).toUpperCase()}${newStr?.slice(1)}`;
};
