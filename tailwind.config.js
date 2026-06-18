/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slack: {
          // Main brand colors
          purple: '#611f69',
          purpleLight: '#7c3085',
          purpleDark: '#4a154b',
          
          // Sidebar colors
          sidebar: '#3f0e40',
          sidebarHover: 'rgba(255, 255, 255, 0.1)',
          sidebarActive: 'rgba(255, 255, 255, 0.15)',
          
          // UI colors
          dark: '#1a1d21',
          darker: '#0d0e0f',
          
          // Accent colors
          green: '#007a5a',
          greenLight: '#148567',
          blue: '#1264a3',
          blueLight: '#1d9bd1',
          yellow: '#f2c744',
          red: '#e01e5a',
          orange: '#ff9000',
          
          // Text colors
          text: '#1d1c1d',
          textLight: '#616061',
          textMuted: '#999',
          
          // Border & Background
          border: '#e0e0e0',
          borderLight: '#f0f0f0',
          hover: '#f8f8f8',
          bg: '#f4ede4',
          bgLight: '#ffffff',
          
          // Active/Selected states
          active: '#1264a3',
          activeLight: 'rgba(18, 100, 163, 0.1)',
        }
      },
      fontFamily: {
        sans: ['Lato', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 1px 3px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'large': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'purple': '0 4px 14px rgba(97, 31, 105, 0.3)',
        'green': '0 4px 14px rgba(0, 122, 90, 0.3)',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'gradient-sidebar': 'linear-gradient(180deg, #3f0e40 0%, #350d36 50%, #2d0a2e 100%)',
        'gradient-purple': 'linear-gradient(135deg, #611f69 0%, #4a154b 100%)',
        'gradient-green': 'linear-gradient(135deg, #007a5a 0%, #148567 100%)',
      },
    },
  },
  plugins: [],
}
