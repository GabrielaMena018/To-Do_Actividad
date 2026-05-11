/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: "#8b5cf6",
            light:   "#c4b5fd",
            dark:    "#6d28d9",
            soft:    "#ede9fe",
          },
          pink: {
            DEFAULT: "#f472b6",
            soft:    "#fce7f3",
          },
          brand: {
            bg:     "#f4f0fb",
            bg2:    "#fdf4ff",
            border: "#e2d9f3",
            txt:    "#1e1b4b",
            txt2:   "#6b7280",
            txt3:   "#a1a1aa",
          },
        },
        fontFamily: {
          sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        },
        boxShadow: {
          s1: "0 1px 4px rgba(139,92,246,.08)",
          s2: "0 4px 20px rgba(139,92,246,.13)",
          s3: "0 8px 40px rgba(139,92,246,.18)",
        },
      },
    },
    plugins: [],
  };
  