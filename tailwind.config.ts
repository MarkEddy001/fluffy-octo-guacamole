import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        elev: "var(--bg-elev)",
        "elev-2": "var(--bg-elev-2)",
        inset: "var(--bg-inset)",
        fg: "var(--fg)",
        muted: "var(--fg-muted)",
        subtle: "var(--fg-subtle)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        accent: "var(--accent)",
        teal: "var(--teal)",
        "hl-bg": "var(--hl-bg)",
        "hl-line": "var(--hl-line)",
        "btn-bg": "var(--btn-bg)",
        "btn-fg": "var(--btn-fg)",
        "bar-bg": "var(--bar-bg)",
        "bar-fg": "var(--bar-fg)",
        border: "var(--line)",
      },
      fontFamily: {
        sans: [
          '"Cursor Gothic"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Helvetica Neue",
          "sans-serif",
        ],
        display: ['"Cursor Display"', '"Cursor Gothic"', "sans-serif"],
        mono: [
          '"Berkeley Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 1px)",
        sm: "calc(var(--radius) - 2px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.28s cubic-bezier(0.2, 0.7, 0.2, 1)",
        "accordion-up": "accordion-up 0.22s cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
