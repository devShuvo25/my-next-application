/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",   // For Next.js App Router
    "./pages/**/*.{js,ts,jsx,tsx}", // For Next.js Pages Router
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
  themes: ["dark", "cupcake", "business", "light"], // available built-in themes
  defaultTheme: "cupcake", // set your default theme here
}
}
