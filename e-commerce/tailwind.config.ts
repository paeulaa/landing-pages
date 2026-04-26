import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2C2C27",
        secondary: "#7A7A6E",
        accent: "#8FAF8A",
        bg: "#F7F5F0",
        surface: "#FFFFFF",
        border: "#E2DDD6",
        error: "#B5594A",
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', "serif"],
        body: ["Inter", "sans-serif"],
      },
      fontSize: {
        display: ["64px", { lineHeight: "1.1", letterSpacing: "0.04em" }],
        h1: ["48px", { lineHeight: "1.1", letterSpacing: "0.04em" }],
        h2: ["36px", { lineHeight: "1.15", letterSpacing: "0.04em" }],
        h3: ["24px", { lineHeight: "1.2", letterSpacing: "0.04em" }],
        h4: ["20px", { lineHeight: "1.25", letterSpacing: "0.04em" }],
        "body-lg": ["18px", { lineHeight: "1.7" }],
        "body-md": ["16px", { lineHeight: "1.7" }],
        "body-sm": ["14px", { lineHeight: "1.7" }],
        label: ["12px", { lineHeight: "1.3", letterSpacing: "0.12em" }],
      },
      fontWeight: {
        display: "700",
        h1: "700",
        h2: "600",
        h3: "600",
        h4: "500",
        body: "400",
        label: "500",
      },
      spacing: {
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "24px",
        6: "32px",
        7: "48px",
        8: "64px",
        9: "96px",
        10: "128px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "16px",
        xl: "24px",
        pill: "999px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(44,44,39,0.08)",
        hover: "0 4px 16px rgba(44,44,39,0.12)",
      },
      letterSpacing: {
        heading: "0.04em",
        label: "0.12em",
      },
      lineHeight: {
        body: "1.7",
      },
    },
  },
} satisfies Config;
