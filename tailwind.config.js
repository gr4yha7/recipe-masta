/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', // warm neutral border
        input: 'var(--color-input)', // subtle cream
        ring: 'var(--color-ring)', // warm saddle brown
        background: 'var(--color-background)', // warm off-white
        foreground: 'var(--color-foreground)', // rich dark brown
        primary: {
          DEFAULT: 'var(--color-primary)', // warm saddle brown
          foreground: 'var(--color-primary-foreground)', // warm off-white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // complementary chocolate
          foreground: 'var(--color-secondary-foreground)', // warm off-white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // muted red
          foreground: 'var(--color-destructive-foreground)', // warm off-white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // subtle cream
          foreground: 'var(--color-muted-foreground)', // medium brown
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // energetic coral
          foreground: 'var(--color-accent-foreground)', // warm off-white
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // warm off-white
          foreground: 'var(--color-popover-foreground)', // rich dark brown
        },
        card: {
          DEFAULT: 'var(--color-card)', // subtle cream
          foreground: 'var(--color-card-foreground)', // rich dark brown
        },
        success: {
          DEFAULT: 'var(--color-success)', // natural sage green
          foreground: 'var(--color-success-foreground)', // warm off-white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // warm orange
          foreground: 'var(--color-warning-foreground)', // warm off-white
        },
        error: {
          DEFAULT: 'var(--color-error)', // muted red
          foreground: 'var(--color-error-foreground)', // warm off-white
        },
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'],
        'body': ['Source Sans 3', 'sans-serif'],
        'caption': ['Inter', 'sans-serif'],
        'data': ['JetBrains Mono', 'monospace'],
        'sans': ['Source Sans 3', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'heading-xl': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '600' }],
        'heading-lg': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '600' }],
        'heading-md': ['1.5rem', { lineHeight: '2rem', fontWeight: '500' }],
        'heading-sm': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '500' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        'body-md': ['1rem', { lineHeight: '1.5rem', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1rem', fontWeight: '400' }],
        'data': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
      },
      borderRadius: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(139, 69, 19, 0.08)',
        'soft-md': '0 6px 16px rgba(139, 69, 19, 0.12)',
        'soft-lg': '0 8px 24px rgba(139, 69, 19, 0.16)',
        'glow': '0 0 0 2px rgba(139, 69, 19, 0.5)',
      },
      animation: {
        'slide-in': 'slideIn 300ms ease-out',
        'expand': 'expand 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-check': 'scaleCheck 150ms ease-out',
        'pulse-gentle': 'pulseGentle 2s infinite',
        'hover-reveal': 'hoverReveal 250ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionTimingFunction: {
        'organic': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}