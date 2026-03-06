"use client";

function LoginError({ error }) {
    return (
        <div className="error-container">
            <h1>Error</h1>
            <p>
                {error.message || "There was an error logging you in."}
                <span>
                    <a href="/login">Login</a>
                </span>
            </p>
        </div>
    );
}
export default LoginError;
