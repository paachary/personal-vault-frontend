"use client";

import classes from "@/app/login/login.module.css";
import ButtonComponent from "@/components/common/button/button";
import Error from "@/components/error/page";
import LoginImagePage from "@/components/layout/login-img/page";
import { useAppSelector } from "@/hooks/hooks";
import { verifyMFACode } from "@/lib/actions/mfa";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

const VerifyMFAPage = () => {
    const router = useRouter();
    const [errors, setErrors] = useState();

    const [mfaCode, setMfaCode] = useState();

    const userData = useAppSelector((state) => state.auth.userData);
    const { mutate, isPending } = useMutation({
        mutationFn: verifyMFACode,
        throwOnError: false,
        onSuccess: (data) => {
            if (!data.success || data.error) {
                setErrors(
                    [data.error] || ["Operation failed. Please try again."]
                );
                setTimeout(() => {
                    router.replace("/login");
                }, 1500);
                return;
            }
            // Clear any previous errors
            setErrors(null);
            if (userData.is_admin === "Y") router.replace("/admin");
            else router.replace("/");
        },
        onError: (error) => {
            console.error("Verification error:", error);
            // Handle unexpected errors (e.g., show generic error message)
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
    function handleVerifyAndSend(e) {
        e.preventDefault();
        const formData = new FormData();
        formData.set("user_name", userData.user_name);
        formData.set("email_id", userData.email);
        formData.set("code", mfaCode);
        mutate(formData);
    }
    return (
        <>
            <div className={classes["body-container"]}>
                <div className={classes["login-container"]}>
                    <LoginImagePage />
                    <div className={classes["login-box"]}>
                        <div className={classes["title"]}>
                            Personal Vault Login
                        </div>
                        <div className={classes["sub-head"]}>
                            Verify One Time Password
                        </div>
                        <p
                            style={{
                                marginTop: "1rem",
                                color: "#666",
                                textAlign: "center",
                            }}
                        >
                            OTP sent to your registered email address
                        </p>

                        <form
                            onSubmit={handleVerifyAndSend}
                            style={{
                                marginTop: "2rem",
                                width: "100%",
                                maxWidth: "400px",
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Enter 6-digit MFA code"
                                required
                                onChange={(e) =>
                                    setMfaCode(
                                        e.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 6)
                                    )
                                }
                                maxLength="6"
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    marginBottom: "1rem",
                                    border: "1px solid #ccc",
                                    borderRadius: "8px",
                                    fontSize: "16px",
                                    textAlign: "center",
                                    letterSpacing: "5px",
                                }}
                            />
                            <div className="btn-container">
                                <ButtonComponent
                                    title="Back"
                                    btnType="cancel"
                                    disabled={isPending}
                                    type="button"
                                />

                                <ButtonComponent
                                    title="Verify"
                                    btnType="save"
                                    disabled={isPending}
                                    type="submit"
                                />
                            </div>
                            {errors && <Error errors={errors} />}
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VerifyMFAPage;
