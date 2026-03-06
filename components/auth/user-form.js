"use client";

import { login, register } from "@/lib/actions/user";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/hooks/hooks";
import { useEffect, useState } from "react";
import { validateInputs } from "@/util/validate-inputs";
import { trimFormDataStrings } from "@/util/validate-text";
import UserFormSubmit from "./user-form-submit";

function UserForm({ type, children, ...props }) {
    const [errors, setErrors] = useState();
    const [loginError, setLoginError] = useState(null); // Add state for login errors

    const router = useRouter();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch({ type: "auth/logout" });
    }, [dispatch]);

    const { mutate, isPending } = useMutation({
        mutationFn: type === "login" ? login : register,
        throwOnError: false, // Change to false so we can handle errors
        onSuccess: (data) => {
            // Check if the response indicates an error
            if (!data.success || data.error) {
                setLoginError(
                    [data.error] || ["Operation failed. Please try again."]
                );
                return;
            }

            // Clear any previous errors
            setLoginError(null);
            setErrors(null);

            dispatch({ type: "auth/login", payload: data });
            dispatch({ type: "details/setItemsList" });
            dispatch({
                type: "details/setPersonalDetails",
                payload: data ?? data,
            });
            router.push("/verify-mfa");
        },
        onError: (error) => {
            console.error("Operation failed:", error);

            // Extract error message
            let errorMessage =
                "An unexpected error occurred. Please try again.";

            if (error.message) {
                errorMessage = error.message;
            } else if (error.error) {
                errorMessage = error.error;
            }

            setLoginError(errorMessage);
        },
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        // Clear previous errors
        setLoginError(null);
        setErrors(null);

        const formData = new FormData(event.currentTarget);

        const editedFormData = trimFormDataStrings(formData);
        if (type === "login") {
            mutate(editedFormData);
        } else if (type === "register") {
            // Handle registration logic here
            const err = validateInputs(editedFormData);
            if (err && err.length > 0) {
                setErrors(err);
                event.preventDefault();
            } else {
                mutate(editedFormData);
            }
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit} method="post">
                {children}

                <UserFormSubmit
                    pending={isPending}
                    type={type}
                    errors={errors}
                    loginError={loginError} // Pass login error to submit component
                    {...props}
                />
            </form>
        </>
    );
}

export default UserForm;
