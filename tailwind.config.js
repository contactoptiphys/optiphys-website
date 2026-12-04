/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Gemstech-style light theme — warm paper, ink text, amber accents.
        // Mirrored in src/config/constants.js → colors.
        paper: '#f6f5f2',        // page background, warm off-white
        surface: '#ffffff',      // solid cards / inputs
        ink: '#17191e',          // primary text, dark pill buttons
        'ink-2': '#4a4f59',      // secondary text
        'ink-3': '#7c828d',      // muted text, placeholders
        line: '#e2e0da',         // borders
        'line-strong': '#cfccc4',
        amber: '#f5b301',        // accent: markers, eyebrow rules, badges, dots
        'amber-soft': '#fdf3d0',
        brand: '#b42318',        // signal red: focus ring, used sparingly
        danger: '#b42318',       // form errors
        'danger-soft': '#fbe9e7',
        ok: '#1f7a4d',
        'ok-soft': '#e4f3ea',
      },
      spacing: {
        gutter: '24px',
        'stack-sm': '8px',
        'margin-mobile': '20px',
        'stack-lg': '32px',
        'container-max': '1152px',
        'stack-md': '16px',
        'margin-desktop': '48px',
        unit: '8px',
      },
      fontFamily: {
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        headline: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        label: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        code: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        wordmark: ['Sora', 'sans-serif'],
      },
      fontSize: {
        // Gemstech scale: big, tight, semibold headings
        'headline-xl': ['4.5rem', { lineHeight: '1.02', letterSpacing: '-0.025em', fontWeight: '600' }],
        'headline-lg': ['2.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline-lg-mobile': ['2.75rem', { lineHeight: '1.05', letterSpacing: '-0.025em', fontWeight: '600' }],
        'headline-md': ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.65', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '1.65', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-sm': ['14px', { lineHeight: '1.2', fontWeight: '500' }],
        'code-sm': ['13px', { lineHeight: '1.5', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
}
