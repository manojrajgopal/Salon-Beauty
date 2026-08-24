// Absolute, forward-slashed globs so content resolution is independent
// of the process cwd (Next may run PostCSS from the monorepo root).
// Forward slashes are required — fast-glob does not accept Windows "\".
const root = __dirname.replace(/\\/g, "/");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    `${root}/src/app/**/*.{ts,tsx,mdx}`,
    `${root}/src/components/**/*.{ts,tsx}`,
    `${root}/src/lib/**/*.{ts,tsx}`,
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens (mapped to CSS variables in globals.css)
        bg: "rgb(var(--bg) / <alpha-value>)",
        "bg-elevated": "rgb(var(--bg-elevated) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        subtle: "rgb(var(--subtle) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        blush: "rgb(var(--blush) / <alpha-value>)",
        espresso: "rgb(var(--espresso) / <alpha-value>)",
        // Raw palette
        ivory: "#F7F3EC",
        cream: "#EFE7DA",
        champagne: "#E4D4BE",
        beige: "#D8C7AE",
        nude: "#CBB79E",
        bronze: "#A6825A",
        charcoal: "#201914",
        soft: "#2A2320",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "10xl": ["9.5rem", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "11xl": ["12rem", { lineHeight: "0.86", letterSpacing: "-0.035em" }],
      },
      letterSpacing: {
        tightest: "-0.05em",
        widest2: "0.35em",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
        section: "clamp(6rem, 12vw, 12rem)",
      },
      maxWidth: {
        edge: "88rem",
      },
      transitionTimingFunction: {
        lux: "cubic-bezier(0.22, 1, 0.36, 1)",
        "lux-in": "cubic-bezier(0.62, 0.05, 0.01, 0.99)",
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        400: "400ms",
        600: "600ms",
        800: "800ms",
        1200: "1200ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -10%)" },
          "30%": { transform: "translate(3%, -15%)" },
          "50%": { transform: "translate(-8%, 5%)" },
          "70%": { transform: "translate(8%, 8%)" },
          "90%": { transform: "translate(-3%, 12%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        marquee: "marquee 40s linear infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        grain: "grain 8s steps(6) infinite",
      },
    },
  },
  plugins: [],
};
