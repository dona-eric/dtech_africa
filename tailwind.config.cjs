// tailwind.config.cjs
// Couleurs et polices tirées de la charte graphique DTech-Africa (docs/charte-graphique-dtech-africa.pdf).

// Bleu roi profond de la charte (#18499A) et ses nuances.
// brand-600 est la couleur officielle : c'est elle qu'on utilise pour les boutons et les aplats.
const brand = {
  50: '#eff5fd',
  100: '#dce8fa',
  200: '#bcd2f5',
  300: '#8fb3ed',
  400: '#5c8de2',
  500: '#2f68cf',
  600: '#18499A',
  700: '#143c7f',
  800: '#102f64',
  900: '#0b2247',
  950: '#06142b',
};

// Gris neutres allant jusqu'au « noir absolu » de la charte (#000000).
// Ils remplacent les gris bleutés par défaut de Tailwind (slate et gray).
const ink = {
  50: '#fafafa',
  100: '#f4f4f5',
  200: '#e5e5e6',
  300: '#d1d1d3',
  400: '#a0a0a5',
  500: '#6f6f75',
  600: '#515156',
  700: '#3a3a3e',
  800: '#1c1c1f',
  900: '#0e0e10',
  950: '#000000',
};

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand,
        slate: ink,
        gray: ink,
      },
      fontFamily: {
        // Texte courant : équivalent libre de Myriad Pro
        sans: ['"Source Sans 3"', '"Myriad Pro"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Grands titres : équivalent libre de Bodoni MT Bold
        display: ['"Libre Bodoni"', '"Bodoni MT"', 'Didot', 'Georgia', 'serif'],
        // Sous-titres, boutons, menus, étiquettes : équivalent libre d'Arial Rounded MT Bold
        ui: ['Nunito', '"Arial Rounded MT Bold"', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
