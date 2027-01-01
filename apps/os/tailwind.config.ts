import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--os-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    /* The brand is square: every rounded-* utility resolves to a straight corner. */
    borderRadius: { none: "0", sm: "0", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "0" },
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        raised: token("raised"),
        line: token("border"),
        fg: token("text"),
        muted: token("muted"),
        faint: token("faint"),
        accent: { DEFAULT: token("accent"), text: token("accent-text") },
        /* Fixed in both themes: what sits on top of saffron. */
        ink: "#211611",
        bone: "#EFE7DA",
        danger: token("danger"),
        success: token("success"),
        info: token("info"),
        chart: token("chart"),
      },
      fontFamily: {
        sans: ["var(--font-space)", "var(--font-plex)", "Geeza Pro", "Segoe UI", "Tahoma", "sans-serif"],
        mono: ["var(--font-jetbrains)", "var(--font-plex)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } },
        "slide-in": { from: { transform: "translateX(var(--slide-from, 100%))" }, to: { transform: "none" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
        "slide-in": "slide-in 0.28s cubic-bezier(0.2, 0.8, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
