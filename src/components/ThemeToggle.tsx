import { useThemeStore } from '../store/themeStore'
import './ThemToggle.css'

const ThemeToggle = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode)
  const toggleDarkMode = useThemeStore((state) => state.toggleDarkMode)

  return (
    <button
      className="theme-toggle"
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
    >
      {isDarkMode ? '☀️' : '🌙'}
    </button>
  )
}

export default ThemeToggle
