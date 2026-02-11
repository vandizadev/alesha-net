import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warna Brand Utama
        primary: {
          DEFAULT: "#0B1F3B", // Biru Tua (Main)
          hover: "#071426",
        },
        electric: {
          DEFAULT: "#2563EB", // Biru Terang (Accent)
          hover: "#1d4ed8",
        },
        secondary: "#64748B", // Warna teks pendukung
      },
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          "2xl": "1280px", // Membatasi lebar agar tidak terlalu melebar di layar besar
        },
      },
    },
  },
  plugins: [],
};
export default config;