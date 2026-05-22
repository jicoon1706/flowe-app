/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#1a1a1a',
        foreground: '#ffffff',
        card: '#2a2a2a',
        'card-foreground': '#ffffff',
        primary: '#C5FF00',
        'primary-foreground': '#000000',
        secondary: '#3a3a3a',
        'secondary-foreground': '#ffffff',
        muted: '#404040',
        'muted-foreground': '#a0a0a0',
        accent: '#C5FF00',
        'accent-foreground': '#000000',
        destructive: '#ff4444',
        'destructive-foreground': '#ffffff',
        border: 'rgba(255, 255, 255, 0.1)',
        input: '#2a2a2a',
        ring: '#C5FF00',
      },
      borderRadius: {
        lg: '1rem',
        xl: '1.25rem',
      },
    },
  },
  plugins: [],
};
