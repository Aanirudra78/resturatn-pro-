import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf7f2',
          100: '#f5efe6',
          200: '#ebdfd1',
          300: '#dec6b5',
          400: '#cca693',
          500: '#b8876e',
          600: '#a67058',
          700: '#8b5a43',
          800: '#734a3b',
          900: '#5f3f35',
        },
        accent: {
          50: '#fdf8f3',
          100: '#faeee5',
          200: '#f5dec9',
          300: '#eec5a5',
          400: '#e5a67d',
          500: '#d98a57',
          600: '#c9723e',
          700: '#a85c33',
          800: '#8b4b2d',
          900: '#743f2a',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
