export function passwordMatchValidator(password, confirmPassword) {
    const errors = [];

    if (
        confirmPassword &&
        password &&
        password.trim() !== confirmPassword.trim()
    ) {
        errors.push("Passwords do not match");
    }
    return errors;
}

export const validatePassword = (name, password) => {
    const errors = [];
    if (!password) {
        errors.push(`${name} cannot be empty`);
    } else {
        if (password.toLowerCase() !== "none") {
            if (password.length < 8) {
                errors.push(`${name} must be at least 8 characters long`);
            }
            if (!/[A-Z]/.test(password)) {
                errors.push(
                    `${name} must contain at least one uppercase letter`
                );
            }
            if (!/[a-z]/.test(password)) {
                errors.push(
                    `${name} must contain at least one lowercase letter`
                );
            }
            if (!/[0-9]/.test(password)) {
                errors.push(` ${name} must contain at least one number`);
            }
            if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                errors.push(
                    `${name} must contain at least one special character`
                );
            }
        }
    }

    return errors;
};
