import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#07090d", panel: "#10151d", electric: "#168cff" },
    fontFamily: { sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;
