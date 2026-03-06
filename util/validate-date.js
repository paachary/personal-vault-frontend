export function verifyDatesValidity(issueDt, expiryDt) {
    const errors = [];

    const maxGapYears = 20;

    const issueDtObj = new Date(issueDt);

    const expiryDtObj = new Date(expiryDt);

    if (issueDtObj && expiryDtObj) {
        if (expiryDtObj <= issueDtObj) {
            errors.push("Expiry date must be greater than issue date");
        }

        if (issueDtObj > new Date()) {
            errors.push(`Issue date cannot be in the future`);
        }

        const diffYears =
            (expiryDtObj - issueDtObj) / (1000 * 60 * 60 * 24 * 365);

        if (diffYears > maxGapYears) {
            errors.push("Expiry date is too far from issue date");
        }
    }
    return errors;
}

export const validateDate = (name, date) => {
    const errors = [];
    if (!date) {
        errors.push(`${name} cannot be empty`);
    } else {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        if (!dateRegex.test(date)) {
            errors.push(`${name} must be in YYYY-MM-DD format`);
        }

        const dateObj = new Date(date);
        if (isNaN(dateObj.getTime())) {
            errors.push("Invalid date format");
        }

        if (name.includes("issue")) {
            if (dateObj > new Date()) {
                errors.push(`${name} cannot be in the future`);
            }
        }

        if (dateObj.getFullYear() < 1900) {
            errors.push(`${name} cannot be earlier than 1900`);
        }
    }
    return errors;
};
