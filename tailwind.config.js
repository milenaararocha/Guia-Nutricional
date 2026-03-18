/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'verde-menta': '#C8E6C9',
        'verde-sage': '#A5C8A0',
        'amarelo-mel': '#FFF3C4',
        'pêssego-suave': '#FFD9C0',
        'rosa-blush': '#F9D0D0',
        'lilás-névoa': '#E8D5F5',
        'creme-areia': '#FBF7EF',
        'branco-leite': '#FFFFFF',
        'texto-principal': '#2D3B2A',
        'texto-suave': '#5A7055',
        'borda-suave': '#D9EAD3',
      },
      fontFamily: {
        'lora': ['Lora', 'serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
