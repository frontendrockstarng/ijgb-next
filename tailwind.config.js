/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme');

module.exports = {
  darkMode: ['class'],
<<<<<<< HEAD
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        custom: '0px 2px 4px 0px #0000001A',
=======
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'custom': '0px 2px 4px 0px #0000001A',
>>>>>>> master
      },
    },
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // Primary brand color (green)
        primary: {
<<<<<<< HEAD
          DEFAULT: '#12692F', // Main brand green
          light: '#E8F5E9', // Light green tint
          dark: '#0D4F24', // Darker shade for hover/active states
        },

        // Background colors
        bg: {
          light: '#FFFCF0', // Off-white/cream background
          white: '#FFFFFF', // Pure white
          dark: '#0A0A0A', // Dark background
        },

        // Text colors
        text: {
          light: '#F6F7F8', // Light text on dark backgrounds
          DEFAULT: '#1A1A1A', // Main text color
          muted: '#3B3B3B', // Muted text
        },

        // Accent colors
        accent: {
          DEFAULT: '#FFF1F0', // Light accent (pinkish)
          hover: '#FFE4E2', // Hover state for accent
        },

        // Utility colors
        success: '#12692F', // Same as primary
        error: '#DC2626', // Red for errors
        warning: '#D97706', // Amber for warnings
=======
          DEFAULT: '#12692F',  // Main brand green
          light: '#E8F5E9',   // Light green tint
          dark: '#0D4F24',    // Darker shade for hover/active states
        },
        
        // Background colors
        bg: {
          light: '#FFFCF0',   // Off-white/cream background
          white: '#FFFFFF', // Pure white
          dark: '#0A0A0A',    // Dark background
        },
        
        // Text colors
        text: {
          light: '#F6F7F8',   // Light text on dark backgrounds
          DEFAULT: '#1A1A1A', // Main text color
          muted: '#3B3B3B',   // Muted text
        },
        
        // Accent colors
        accent: {
          DEFAULT: '#FFF1F0', // Light accent (pinkish)
          hover: '#FFE4E2',   // Hover state for accent
        },
        
        // Utility colors
        success: '#12692F',   // Same as primary
        error: '#DC2626',     // Red for errors
        warning: '#D97706',   // Amber for warnings
>>>>>>> master
      },
      fontFamily: {
        sans: ['var(--font-inter)', ...fontFamily.sans],
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
<<<<<<< HEAD
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
=======
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
>>>>>>> master
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
        '3xl': ['1.75rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      spacing: {
<<<<<<< HEAD
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
        34: '8.5rem',
        38: '9.5rem',
        42: '10.5rem',
        46: '11.5rem',
        50: '12.5rem',
        54: '13.5rem',
        58: '14.5rem',
        62: '15.5rem',
        66: '16.5rem',
        70: '17.5rem',
        74: '18.5rem',
        78: '19.5rem',
        82: '20.5rem',
        86: '21.5rem',
        90: '22.5rem',
        94: '23.5rem',
        98: '24.5rem',
        100: '26rem',
        104: '28rem',
        108: '30rem',
        112: '32rem',
        116: '34rem',
        120: '36rem',
=======
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '74': '18.5rem',
        '78': '19.5rem',
        '82': '20.5rem',
        '86': '21.5rem',
        '90': '22.5rem',
        '94': '23.5rem',
        '98': '24.5rem',
        '100': '26rem',
        '104': '28rem',
        '108': '30rem',
        '112': '32rem',
        '116': '34rem',
        '120': '36rem',
>>>>>>> master
      },
    },
  },
  plugins: [],
<<<<<<< HEAD
};
=======
}
>>>>>>> master
