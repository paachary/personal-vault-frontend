// hooks/useCommonLogic.js
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query"; // or your mutation library
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { queryClient } from "@/lib/queryClient";
import { useState } from "react";

function useEntityMutation(mutationFn, redirectPath, item) {
    const router = useRouter();
    const token = useAppSelector((state) => state.auth.token);

    const [errors, setErrors] = useState();

    const dispatch = useAppDispatch();

    const mutation = useMutation({
        mutationFn,
        throwOnError: false,
        onSuccess: (data) => {
            if (!data.success || data.error) {
                setErrors(
                    [data.error] || ["Operation failed. Please try again."]
                );

                return;
            }

            setErrors(null);

            dispatch({
                type: "common/setStatus",
                payload: {
                    message: data.message,
                    success: data.success,
                    error: data.error,
                    warning: data.warning,
                },
            });

            // Invalidate multiple related queries
            queryClient.invalidateQueries(["personalDetails"]);

            // Optional: Refetch immediately
            queryClient.refetchQueries(["personalDetails"]);

            // Redirect or update UI upon successful login
            router.push(redirectPath);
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

            setErrors(errorMessage);
        },
    });

    const handleSubmit = (event, data, initialData) => {
        event.preventDefault();
        mutation.mutate({ formData: data, token, initialData });
    };

    return { mutation, handleSubmit, errors };
}

export default useEntityMutation;
