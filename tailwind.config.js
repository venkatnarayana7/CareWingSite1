/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cw-bg': '#eaeaea',
        'cw-card': 'rgba(255,255,255,0.75)',
        'cw-primary': '#2A9D8F',
        'cw-primary-dark': '#21867a',
        'cw-secondary': '#264653',
        'cw-accent': '#E9C46A',
        'cw-text': '#1D3557',
        'cw-muted': '#6B7280',
        'cw-border': 'rgba(255,255,255,0.9)',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'soft': '0 8px 32px rgba(0,0,0,0.04)',
        'soft-lg': '0 12px 40px rgba(0,0,0,0.06)',
        'glow': '0 0 40px rgba(42,157,143,0.15)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
