/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#001adc',
        secondary: '#ffcb18',
        success: '#22C55E',
        error: '#EF4444',
        disabled: '#E2E8F0',
        'disabled-text': '#94A3B8',
        surface: '#ffffff',
        border: '#CBD5E1',
        text: {
          DEFAULT: '#1E293B',
          secondary: '#2D3748',
          muted: '#64748B',
        },
      },
      borderRadius: {
        btn: '8px',
        card: '12px',
        input: '8px',
        xl: '12px',
        '2xl': '16px',
      },
      spacing: {
        'btn-h': '52px',
        'input-h': '52px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
