"use client";

function ErrorPage({ error }) {
    return (
        <html>
            <body>
                <div className="error-container">
                    <h1>Error!!</h1>
                    <p>{error.message || "Error Performing the Operation!"}</p>
                    <p>
                        <a href="/login">Login</a>
                    </p>
                </div>
            </body>
        </html>
    );
}
export default ErrorPage;
