/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#081122",
        mist: "#f5f7fb",
        accent: "#7c4dff",
        cyan: "#31c8ff",
        panel: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(8, 17, 34, 0.25)",
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at top, rgba(124,77,255,0.18), transparent 35%), radial-gradient(circle at 80% 20%, rgba(49,200,255,0.15), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0))",
      },
    },
  },
  plugins: [],
};
