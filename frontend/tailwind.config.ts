import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/widgets/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/entities/**/*.{js,ts,jsx,tsx,mdx}',
    './src/shared/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        medical: {
          50: '#f0f7fe',
          100: '#e0effd',
          200: '#bbddfa',
          300: '#7fc0f6',
          400: '#3ba1ef',
          500: '#1b5ea6', // Primary Medical Blue
          600: '#2e75b6', // Secondary Mid Blue
          700: '#0e4682',
          800: '#103c6d',
          900: '#13335a',
        },
        accent: {
          cyan: '#00b4d8',
        },
        dark: {
          bg: '#0d1117',
          card: '#161b22',
          border: '#30363d',
        },
      },
      borderRadius: {
        card: '12px',
        input: '8px',
      },
      spacing: {
        base: '4px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
