// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A2540', // Un bleu nuit très professionnel
          light: '#3B5E8C',   // Une nuance plus claire pour les accents
          dark: '#061A2E',    // Une nuance plus foncée pour les fonds
        },
        accent: {
          DEFAULT: '#4F46E5', // Un indigo vibrant pour les CTA (similaire à l'ancien)
          hover: '#4338CA',   // Pour le survol
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    },
  },
  plugins: [],
}
