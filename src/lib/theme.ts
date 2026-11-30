// Mirrors the web app's @theme tokens (src/index.css) for places that need
// raw JS color values rather than NativeWind classNames — icon fills,
// gradients, the status bar, chart colors.

export const colors = {
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  emerald: { 50: '#ecfdf5', 500: '#10b981', 600: '#059669', 700: '#047857' },
  amber: { 50: '#fffbeb', 500: '#f59e0b', 600: '#d97706', 700: '#b45309' },
  red: { 50: '#fef2f2', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c' },
  cyan: { 500: '#06b6d4' },
  white: '#ffffff',
};

export const gradients = {
  primary: [colors.primary[600], colors.primary[500]],
  brand: [colors.primary[600], colors.cyan[500]],
  danger: [colors.red[600], colors.red[500]],
  success: [colors.emerald[600], colors.emerald[500]],
  warning: [colors.amber[600], colors.amber[500]],
};

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};
