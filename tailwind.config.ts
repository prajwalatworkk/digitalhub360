import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./content/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        soft: "var(--bg-soft)",
        cta: { DEFAULT: "var(--cta)", hover: "var(--cta-hover)", ink: "var(--cta-ink)" },
        key: "#ffb84d",
        brand: "var(--brand)",
        danger: "var(--danger)",
        surface: "var(--bg-elevated)",
        foreground: "var(--text)",
        muted: "var(--text-muted)",
        border: "var(--border)",
        glass: "var(--glass-bg)",
        accent: {
          primary: "var(--accent-primary)",
          secondary: "var(--accent-secondary)",
          tertiary: "var(--accent-tertiary)"
        }
      },
      fontFamily: {
        display: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-manrope)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 8px 24px -10px var(--shadow-pulse)",
        pulse: "0 12px 32px -12px var(--shadow-pulse)"
      }
    }
  },
  plugins: [
    // Very narrow phones, and phones whose visible area is short (iPhone SE with toolbars).
    plugin(({ addVariant }) => {
      addVariant("tiny", "@media (max-width: 359px)");
      addVariant("short", "@media (max-height: 600px) and (max-width: 639px)");
      // A phone held sideways: very little height, so fewer things stay fixed on screen.
      addVariant("sideways", "@media (max-height: 480px) and (min-width: 480px) and (max-width: 1023px)");
    })
  ]
};

export default config;
