/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        poppins: "Poppins",
        "poppins-bold": "Poppins-Bold",
        "poppins-light": "Poppins-Light",
        "poppins-medium": "Poppins-Medium",
        "poppins-semibold": "Poppins-SemiBold",
      },
      colors: {
        primary: "#1D1617",
        secondary: "#ADA4A5",
        tertiary: "#A4C8FF",
        gray: "#7B6F72",
        background: "#FFFFFF",
        placeholder: "#F7F8F8",
      }
    },
  },
  plugins: [],
}
