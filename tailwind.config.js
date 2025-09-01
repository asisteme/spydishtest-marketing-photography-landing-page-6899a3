/** @type {import(&#39;tailwindcss&#39;).Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#f1f1f6",
          primary: "#4c4c96",
          dark: "#323261",
          accent: "#ff9363"
        }
      },
      fontFamily: {
        headline: ["Inter", "sans-serif"],
        body: ["Nunito", "sans-serif"]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms")
  ]
};
