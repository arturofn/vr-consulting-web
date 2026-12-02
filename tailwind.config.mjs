/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: '#181123',
          light: '#271C38',
          dark: '#0F0A17',
        },
        brand: {
          DEFAULT: '#562D83',
          dark: '#422068',
          light: '#6D3DA3',
          soft: '#F4F1F8',
        },
        gold: {
          DEFAULT: '#C9A469',
          hover: '#B89154',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};