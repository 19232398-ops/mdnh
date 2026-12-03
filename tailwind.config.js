/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mdnh: {
          green: "#0C4A24", // Hijau Tua (Primary)
          lime: "#A8D13F", // Hijau Muda (Accent 1)
          gold: "#F2B632", // Kuning (Accent 2)
          cream: "#EFE6D6", // Krem (Background Utama)
          "cream-light": "#F7F1E6", // Krem Terang (Kartu)
          charcoal: "#14301D", // Arang Hijau (Teks Isi)
        },
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
