import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink: "#0b0d0c", panel: "#121614", lime: "#c5f467", muted: "#8e9991" } } }, plugins: [] };
export default config;
