import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-primary-fixed": "#131b2e",
        "primary": "#000000",
        "on-secondary-fixed-variant": "#004395",
        "primary-fixed": "#dae2fd",
        "primary-container": "#131b2e",
        "on-secondary-fixed": "#001a42",
        "on-tertiary-fixed-variant": "#444749",
        "on-primary": "#ffffff",
        "tertiary-fixed": "#e0e3e5",
        "background": "#f8f9ff",
        "secondary": "#0058be",
        "on-tertiary-fixed": "#191c1e",
        "on-tertiary": "#ffffff",
        "primary-fixed-dim": "#bec6e0",
        "secondary-container": "#2170e4",
        "secondary-fixed": "#d8e2ff",
        "on-error": "#ffffff",
        "on-tertiary-container": "#818486",
        "surface-dim": "#cbdbf5",
        "surface-container-low": "#eff4ff",
        "on-background": "#0b1c30",
        "inverse-on-surface": "#eaf1ff",
        "secondary-fixed-dim": "#adc6ff",
        "surface-container-highest": "#d3e4fe",
        "on-primary-fixed-variant": "#3f465c",
        "surface-container": "#e5eeff",
        "on-error-container": "#93000a",
        "on-secondary": "#ffffff",
        "tertiary": "#000000",
        "on-secondary-container": "#fefcff",
        "inverse-surface": "#213145",
        "on-surface": "#0b1c30",
        "surface-bright": "#f8f9ff",
        "tertiary-container": "#191c1e",
        "surface-tint": "#565e74",
        "error-container": "#ffdad6",
        "tertiary-fixed-dim": "#c4c7c9",
        "error": "#ba1a1a",
        "inverse-primary": "#bec6e0",
        "outline-variant": "#c6c6cd",
        "surface": "#f8f9ff",
        "outline": "#76777d",
        "surface-variant": "#d3e4fe",
        "surface-container-lowest": "#ffffff",
        "on-primary-container": "#7c839b",
        "on-surface-variant": "#45464d",
        "surface-container-high": "#dce9ff"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "unit": "8px",
        "section-gap": "80px",
        "margin-mobile": "20px",
        "margin-desktop": "64px",
        "gutter": "24px",
        "container-max": "1280px"
      },
      fontFamily: {
        "display-lg-mobile": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "display-lg": ["Inter", "sans-serif"],
        "headline-sm": ["Inter", "sans-serif"],
        "headline-md": ["Inter", "sans-serif"],
        "label-caps": ["JetBrains Mono", "monospace"],
        "button-text": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"]
      },
      fontSize: {
        "display-lg-mobile": ["36px", { lineHeight: "44px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "headline-md": ["30px", { lineHeight: "38px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "label-caps": ["12px", { lineHeight: "16px", letterSpacing: "0.05em", fontWeight: "500" }],
        "button-text": ["16px", { lineHeight: "20px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }]
      }
    },
  },
  plugins: [],
};

export default config;
