import type { Config } from "tailwindcss";
const c = (n: string) => `hsl(var(--${n}) / <alpha-value>)`;
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), surface: c("surface"), line: c("border"), fg: c("fg"), muted: c("muted"),
        accent: c("accent"), "accent-fg": c("accent-fg"), danger: c("danger"), ok: c("ok"), warn: c("warn") },
      fontFamily: { sans: ["var(--font-main)", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 2px hsl(var(--fg) / 0.04), 0 4px 12px hsl(var(--fg) / 0.04)" },
    },
  },
  plugins: [],
};
export default config;
