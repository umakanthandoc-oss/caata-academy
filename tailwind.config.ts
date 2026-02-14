import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: {
                    navy: "#0f172a",
                    gold: "#b89b5e",
                },
                surface: {
                    DEFAULT: "#ffffff",
                    muted: "#f1f5f9",
                },
            },
            fontFamily: {
                sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
                serif: ["var(--font-serif)", "ui-serif", "Georgia"],
            },
        },
    },
    plugins: [],
};

export default config;
