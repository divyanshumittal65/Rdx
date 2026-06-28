import type { ReactNode } from 'react'
import { useThemeStore } from '../store/themeStore'
import { lightTheme, darkTheme } from '../constants/theme'

interface ThemeProviderProps {
  children: ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode)
  const theme = isDarkMode ? darkTheme : lightTheme

  // Set CSS variables
  const root = document.documentElement
  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(
      `--color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`,
      value
    )
  })

  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'} data-theme={isDarkMode ? 'dark' : 'light'}>
      {children}
    </div>
  )
}
