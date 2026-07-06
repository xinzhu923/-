/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#FFFFFF',
          light: '#FAF8F5',
          lighter: '#F7F4F0',
          card: '#FFFFFF',
        },
        accent: {
          cyan: '#7EC8C8',
          peach: '#F0A890',
          lavender: '#B8A8D8',
          DEFAULT: '#7EC8C8',
        },
        muted: {
          DEFAULT: '#6B6B6B',
          dark: '#A0A0A0',
        },
        text: {
          primary: '#2D2D2D',
          secondary: '#6B6B6B',
          muted: '#A0A0A0',
        },
      },
      maxWidth: { site: '1700px' },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
