/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep black-navy background from the brand design system
        navy: "#06111B",
        // Secondary background
        surface: "#0B1925",
        // Card surfaces
        card: "#102431",
        // Primary text
        ink: "#F5F7FA",
        // Secondary text
        "ink-muted": "#B6C5D3",
        // Borders - subtle dark slate
        border: "#1E3340",
        // Primary accent: sophisticated emerald
        emerald: "#20E6A0",
        // Secondary accent: restrained cyan
        cyan: "#24CEDB",
        // Small highlights only
        "neon-green": "#20E6A0",
        // Legacy alias retained for the existing pricing/quote pages
        "electric-cyan": "#20E6A0",
      },
      fontFamily: {
        display: [
          "Inter",
          "Segoe UI Variable Display",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        mono: ["Fira Code", "Cascadia Code", "Consolas", "monospace"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.4, 0, 0.2, 1)",
        bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
    },
  },
  plugins: [],
}
