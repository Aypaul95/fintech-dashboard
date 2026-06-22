/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#1A4FE8",
          dark: "#1240c5",
          light: "#EAF0FF",
        },

        text: "#0E1B2E",
        muted: "#5E6E8A",
        border: "#DDE3EE",
        bg: "#F5F7FB",
      },

      fontFamily: {
        sora: ["var(--font-sora)"],
        sans: ["var(--font-dm-sans)"],
      },

      boxShadow: {
        card: "0 12px 32px rgba(26,79,232,0.1)",
        floating: "0 8px 24px rgba(0,0,0,0.12)",
        phone: "0 20px 60px rgba(26,79,232,0.3)",
      },

      borderRadius: {
        xl2: "16px",
      },

      backgroundImage: {
        hero:
          "linear-gradient(135deg, #c8d8ff 0%, #a0b8f0 50%, #7090d8 100%)",

        cta:
          "linear-gradient(135deg, #1A4FE8 0%, #0e2ea0 100%)",

        phone:
          "linear-gradient(160deg, #1A4FE8, #0e2ea0)",
      },

      maxWidth: {
        container: "1200px",
      },
    },
  },

  plugins: [],
};