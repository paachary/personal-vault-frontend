export const validateEmail = (name, email) => {
    const errors = [];
    if (!email) {
        errors.push(`${name} cannot be empty`);
    } else {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            errors.push("Invalid email format");
        }
    }
    return errors;
};
