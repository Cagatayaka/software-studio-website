/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060608',
        carbon: '#0B0B0F',
        surface: '#101118',
        electric: '#2563EB',
        emeraldLive: '#10B981',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        glass: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 24px 60px -15px rgba(0, 0, 0, 0.7)',
        electricGlow: '0 0 32px -4px rgba(37, 99, 235, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.25)',
      },
    },
  },
  plugins: [],
};
