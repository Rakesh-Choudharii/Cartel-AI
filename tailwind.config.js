/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cartel: {
          black: '#000000',
          void: '#050508',
          surface: '#0a0a0f',
          panel: '#111118',
          border: 'rgba(255,255,255,0.08)',
          silver: '#c0c0c8',
          chrome: '#e8e8f0',
          glow: 'rgba(255,255,255,0.6)',
          neon: 'rgba(200,210,255,0.15)',
        },
      },
      fontFamily: {
        display: ['"SF Pro Display"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"SF Mono"', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(255,255,255,0.08), 0 0 120px rgba(255,255,255,0.04)',
        'glow-lg': '0 0 80px rgba(255,255,255,0.12), 0 0 160px rgba(255,255,255,0.06)',
        chrome: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 32px rgba(0,0,0,0.6)',
        panel: '0 25px 50px -12px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
