/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "var(--primary)",
                surface: "var(--surface)",
                grid: "var(--grid-color)",
            },
            fontFamily: {
                display: ["var(--font-michroma)", "sans-serif"],
                mono: ["var(--font-space-mono)", "monospace"],
            }
        },
    },
    plugins: [],
};
