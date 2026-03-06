import Providers from "@/components/providers/providers";

import "./global.css";

export const metadata = {
    title: "My Personal Vault",
    description:
        "This application provides a safe method to store your passwords for multiple utilities.",
    icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon.ico",
        apple: "/apple-icon.png",
        other: {
            rel: "icon",
            url: "/favicon-32x32.png",
        },
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    // Also supports: themeColor, colorScheme
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="shortcut icon" href="/favicon.ico" />
            </head>
            <body>
                <div className="main-container">
                    <Providers>{children}</Providers>
                </div>
            </body>
        </html>
    );
}
