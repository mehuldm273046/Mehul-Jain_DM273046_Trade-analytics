/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0B132B',
        slateDeep: '#1C2940',
        tealEmerald: '#14B8A6',
        champagne: '#D4AF78',
        ivory: '#F8F6F0',
        coolGrey: '#94A3B8',
        coral: '#EF6461',
        emeraldGain: '#22C55E',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        stone: '0 20px 50px -15px rgba(11, 19, 43, 0.35)',
        glass: '0 8px 32px rgba(11, 19, 43, 0.25)',
      },
    },
  },
  plugins: [],
};
