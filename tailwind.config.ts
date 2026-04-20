import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "on-primary-fixed-variant": "#5100cf",
        "on-primary-fixed": "#21005e",
        "inverse-on-surface": "#2e3037",
        "tertiary-container": "#b6009e",
        "outline-variant": "#494456",
        primary: "#cebdff",
        error: "#ffb4ab",
        "secondary-container": "#00d2fd",
        outline: "#948da3",
        "on-tertiary": "#5e0051",
        "on-tertiary-fixed-variant": "#850073",
        "surface-tint": "#cebdff",
        "on-primary": "#380094",
        "on-secondary-fixed": "#001f27",
        "surface-container-high": "#272a31",
        "primary-fixed": "#e8ddff",
        "primary-fixed-dim": "#cebdff",
        "surface-container-lowest": "#0b0e14",
        "on-secondary": "#003642",
        "tertiary-fixed-dim": "#ffade5",
        surface: "#10131a",
        "on-tertiary-fixed": "#3a0031",
        tertiary: "#ffade5",
        "on-tertiary-container": "#ffd3ee",
        "on-secondary-fixed-variant": "#004e5f",
        "on-primary-container": "#e5daff",
        "on-background": "#e1e2eb",
        "secondary-fixed": "#b4ebff",
        "tertiary-fixed": "#ffd7ef",
        "primary-container": "#6f2cff",
        "surface-container-highest": "#32353c",
        "on-secondary-container": "#005669",
        "surface-container": "#1d2026",
        "inverse-primary": "#6a23fa",
        background: "#10131a",
        "on-error-container": "#ffdad6",
        "on-error": "#690005",
        secondary: "#a2e7ff",
        "on-surface-variant": "#cbc3d9",
        "surface-dim": "#10131a",
        "surface-container-low": "#191c22",
        "error-container": "#93000a",
        "surface-variant": "#32353c",
        "secondary-fixed-dim": "#3cd7ff",
        "on-surface": "#e1e2eb",
        "inverse-surface": "#e1e2eb",
        "surface-bright": "#363940"
      },
      fontFamily: {
        headline: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        label: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        "ambient-primary": "0 0 20px rgba(111,44,255,0.05)"
      }
    }
  },
  plugins: []
};

export default config;
