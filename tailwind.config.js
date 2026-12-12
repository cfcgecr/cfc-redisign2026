/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cfc-navy": "#0A1A3C",
        "cfc-slate": "#475569",
        "cfc-blue": "#1D63ED",
        "cfc-cyan": "#00B4D8",
        "cfc-purple": "#7C3AED",
        "cfc-indigo": "#4F46E5",
        "cfc-surface": "#F4F8FF",
        // Legacy aliases kept safe for any remaining references
        "primary-blue": "#0A1A3C",
        "secondary-blue": "#142B5A",
        "light-blue": "#1D63ED",
        "text-white": "#0A1A3C",
        "primary-green": "#1D63ED",
        "secondary-green": "#00B4D8",
        "primary-gray": "#E2E8F0",
        "secondary-gray": "#64748B",
        "footer-background": "#0A1A3C",
      },
      fontFamily: {
        primary: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        handwriting: ["'Caveat'", "'Segoe Script'", "cursive"],
        secondary: ["'Caveat'", "'Segoe Script'", "cursive"],
      },
      boxShadow: {
        card: "0 12px 32px -10px rgba(29, 99, 237, 0.12), 0 4px 12px -4px rgba(10, 26, 60, 0.06)",
        "card-hover":
          "0 20px 40px -12px rgba(29, 99, 237, 0.2), 0 8px 18px -6px rgba(10, 26, 60, 0.08)",
        pill: "0 10px 24px -8px rgba(29, 99, 237, 0.35)",
      },
    },
  },
  plugins: [],
};
