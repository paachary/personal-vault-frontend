"use client";

function ErrorPage({ error }) {
    return (
        <div className="error-container">
            <h1>Error!!</h1>
            <p>{error.message || "Error Performing the Operation!"}</p>
            <p>
                <a href="/login">Login</a>
            </p>
        </div>
    );
}
export default ErrorPage;
