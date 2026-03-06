import Link from "next/link";

import UserForm from "@/components/auth/user-form";

import classes from "./login.module.css";
import LoginImagePage from "@/components/layout/login-img/page";

function LoginPage() {
    return (
        <>
            <div className={classes["body-container"]}>
                <div className={classes["login-container"]}>
                    <LoginImagePage />
                    <div className={classes["login-box"]}>
                        <div className={classes["title"]}>
                            Personal Vault Login
                        </div>
                        <UserForm className="login-btn" type="login">
                            <div className={classes["input-group"]}>
                                <label htmlFor="user_name">User Name</label>
                                <input
                                    type="text"
                                    id="user_name"
                                    name="user_name"
                                    required
                                />
                            </div>
                            <div className={classes["input-group"]}>
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                />
                            </div>
                        </UserForm>

                        {/* <div className="register-link">
                            <p>
                                Forgot Password?{" "}
                                <Link href="#">Reset Password</Link>
                            </p>
                        </div> */}

                        <div className="register-link">
                            <p>
                                Not registered?{" "}
                                <Link href="/register">Create an account</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default LoginPage;
