// Design tokens and theme configuration
export const lightTheme = {
  // Primary colors
  primary: '#2563eb', // Blue 600
  primaryLight: '#3b82f6', // Blue 500
  primaryDark: '#1e40af', // Blue 700
  
  // Neutral palette
  background: '#ffffff',
  surface: '#f9fafb', // Gray 50
  surfaceSecondary: '#f3f4f6', // Gray 100
  border: '#e5e7eb', // Gray 200
  borderLight: '#f3f4f6', // Gray 100
  text: '#111827', // Gray 900
  textSecondary: '#6b7280', // Gray 500
  textTertiary: '#9ca3af', // Gray 400
  
  // Status colors
  success: '#10b981',
  successLight: '#d1fae5',
  warning: '#f59e0b',
  warningLight: '#fef3c7',
  danger: '#ef4444',
  dangerLight: '#fee2e2',
  
  // Semantic
  overlay: 'rgba(0, 0, 0, 0.4)',
  shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  shadowLg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  shadowXl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
  
  // Gradients
  gradientPrimary: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
  gradientSuccess: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
}

export const darkTheme = {
  // Primary colors
  primary: '#3b82f6', // Blue 500
  primaryLight: '#60a5fa', // Blue 400
  primaryDark: '#1e40af', // Blue 700
  
  // Neutral palette
  background: '#0f172a', // Slate 950
  surface: '#1e293b', // Slate 900
  surfaceSecondary: '#334155', // Slate 700
  border: '#475569', // Slate 600
  borderLight: '#334155', // Slate 700
  text: '#f1f5f9', // Slate 100
  textSecondary: '#cbd5e1', // Slate 300
  textTertiary: '#94a3b8', // Slate 400
  
  // Status colors
  success: '#10b981',
  successLight: '#064e3b',
  warning: '#f59e0b',
  warningLight: '#78350f',
  danger: '#ef4444',
  dangerLight: '#7f1d1d',
  
  // Semantic
  overlay: 'rgba(0, 0, 0, 0.7)',
  shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.3)',
  shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.4)',
  shadowLg: '0 10px 15px -3px rgb(0 0 0 / 0.5)',
  shadowXl: '0 20px 25px -5px rgb(0 0 0 / 0.6)',
  
  // Gradients
  gradientPrimary: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
  gradientSuccess: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
}

export type Theme = typeof lightTheme
