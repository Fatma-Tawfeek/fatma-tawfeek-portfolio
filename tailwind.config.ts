import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

// Design tokens from CLAUDE.md / design/*.dc.html
const gradients = {
  // Copper button
  copper: 'linear-gradient(135deg,#8E4A1E 0%,#B0622C 50%,#E29A62 82%,#C98552 100%)',
  // Copper italic emphasis words (used with bg-clip-text)
  'copper-text': 'linear-gradient(100deg,#8E4A1E 0%,#B0622C 38%,#D98C57 60%,#B0622C 80%,#A85A26 100%)',
  // Navy buttons, marquee, CTA band
  navy: 'linear-gradient(135deg,#2A4290 0%,#1B2B5E 52%,#121D45 100%)',
  // FT logo circle
  'navy-logo': 'linear-gradient(135deg,#2A4290 0%,#1B2B5E 55%,#121D45 100%)',
  // "FT" letters inside the logo
  'logo-text': 'linear-gradient(120deg,#E8AA7A 0%,#F4C9A4 45%,#D98C57 100%)',
  // Scroll progress bar (horizontal)
  progress: 'linear-gradient(90deg,#8E4A1E 0%,#B0622C 50%,#E08A55 80%,#F4B48A 100%)',
  // Scrollbar thumb (vertical)
  scrollbar: 'linear-gradient(180deg,#8E4A1E 0%,#B0622C 45%,#E08A55 75%,#F4B48A 100%)',
}

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './error.vue',
    './content/**/*.{json,ts}',
  ],
  theme: {
    screens: {
      // mobile < 640, tablet < 1024 (CLAUDE.md "Responsive")
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        cream: '#FCFAF6',
        sand: '#F8F4EE',
        line: '#EEE6DA',
        navy: {
          DEFAULT: '#1B2B5E',
          light: '#2A4290',
          dark: '#121D45',
        },
        muted: {
          DEFAULT: '#4A5272',
          // was #8089A6 (design): darkened to pass WCAG AA contrast (4.5:1) on cream and sand
          2: '#626D90',
        },
        copper: {
          DEFAULT: '#B0622C',
          text: '#A85A26',
          dark: '#8E4A1E',
          light: '#E8AA7A',
          gold: '#D4A574', // marquee ✦ and border tint
        },
        // secondary neutrals used in the designs
        'line-strong': '#E2D8CA', // pill borders, circular arrow buttons
        'line-skills': '#E6DCCD', // dividers inside the sand skills band
        'input-line': '#D9CCBA', // form input underline
        underline: '#D9C2A8', // text-link underline
        dot: '#C9B39A', // footer "·" separators
        'avatar-bg': '#E1E8F6', // avatar placeholder background (not 'avatar': that name clashed with shadow-avatar)
        success: '#3F8F5A', // "open to work" dot
      },
      backgroundImage: Object.fromEntries(
        Object.entries(gradients).map(([k, v]) => [`gradient-${k}`, v]),
      ), // bg-gradient-copper, bg-gradient-navy, …
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        'ar-heading': ['Kufam', 'serif'],
        'ar-body': ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        gutter: '64px', // desktop side padding
        'gutter-sm': '20px', // mobile side padding
      },
      boxShadow: {
        // FT logo: cream gap + copper ring + soft drop
        logo: '0 0 0 2px #FCFAF6, 0 0 0 3.5px #B0622C, 0 8px 18px -8px rgba(27,43,94,0.55)',
        // Avatar: same ring as the logo (cream gap + copper ring + soft drop)
        avatar: '0 0 0 2px #FCFAF6, 0 0 0 3.5px #B0622C, 0 8px 18px -8px rgba(27,43,94,0.55)',
        'avatar-sand': '0 0 0 2px #F8F4EE, 0 0 0 3.5px #B0622C, 0 8px 18px -8px rgba(27,43,94,0.55)',
        // Floating WhatsApp button
        float: '0 14px 30px -14px rgba(27,43,94,0.45)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        // Gradient text for italic emphasis words
        '.text-gradient-copper': {
          color: '#B0622C',
          'background-image': gradients['copper-text'],
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.text-gradient-logo': {
          color: '#E8AA7A',
          'background-image': gradients['logo-text'],
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
      })
    }),
  ],
}
