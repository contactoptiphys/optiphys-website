// Design tokens

// WhatsApp configuration
export const whatsappNumber = '917842363232'
export const whatsappMessage = 'Hello OptiPhys, I would like to know more about your automation services.'

// Mirrors tailwind.config.js → theme.extend.colors (Gemstech-style light theme).
// Use for inline values (SVG strokes, Icon color props) where a Tailwind class can't reach.
export const colors = {
  paper: '#f6f5f2',       // page background
  surface: '#ffffff',
  ink: '#17191e',         // primary text, dark pill buttons, icons
  ink2: '#4a4f59',        // secondary text
  ink3: '#7c828d',        // muted text
  line: '#e2e0da',
  lineStrong: '#cfccc4',
  amber: '#f5b301',       // accent
  amberSoft: '#fdf3d0',
  brand: '#b42318',       // signal red, sparingly
  danger: '#b42318',
  dangerSoft: '#fbe9e7',
};

export const fontFamilies = {
  sans: 'Archivo, ui-sans-serif, system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
  wordmark: 'Sora, sans-serif',
};

export const fontSizes = {
  'headline-xl': ['48px', '1.2', '-0.02em', '700'],
  'headline-lg': ['32px', '1.3', '-0.01em', '600'],
  'headline-md': ['24px', '1.4', '600'],
  'body-lg': ['18px', '1.6', '400'],
  'body-md': ['16px', '1.6', '400'],
  'label-sm': ['14px', '1.2', '0.05em', '500'],
  'code-sm': ['13px', '1.5', '400'],
};

export const spacing = {
  gutter: '24px',
  'stack-sm': '8px',
  'stack-md': '16px',
  'stack-lg': '32px',
  'margin-mobile': '20px',
  'margin-desktop': '48px',
  containerMax: '1280px',
  unit: '8px',
};

export const borderRadius = {
  DEFAULT: '0.25rem',
  lg: '0.5rem',
  xl: '0.75rem',
  full: '9999px',
};

export const animations = {
  spin: 'spin 10s linear infinite',
  'spin-slow': 'spin 20s linear infinite',
  float: 'float 3s ease-in-out infinite',
};

export const zIndices = {
  'dropdown': '1000',
  sticky: '1020',
 fixed: '1030',
 modal: '1040',
 popover: '1050',
 tooltip: '1060',
};