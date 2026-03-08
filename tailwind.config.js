/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#050a18',
          800: '#0a1128',
          700: '#0f1735',
          600: '#141e46',
        },
        accent: {
          cyan: '#06b6d4',
          purple: '#8b5cf6',
          'cyan-light': '#22d3ee',
          'purple-light': '#a78bfa',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'ring-rotate': 'ring-rotate 20s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'scroll-line': 'scroll-line 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ring-rotate': {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
          '50%': { transform: 'translateX(-50%) translateY(-8px)' },
        },
        'scroll-line': {
          '0%, 100%': { opacity: '0.3', transform: 'scaleY(0.5)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(6,182,212,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(6,182,212,0.3), 0 0 80px rgba(139,92,246,0.15)' },
        },
      },
    },
  },
  plugins: [],
}
