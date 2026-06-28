import { create } from 'zustand'

interface ThemeStore {
  isDarkMode: boolean
  toggleDarkMode: () => void
  setDarkMode: (value: boolean) => void
}

export const useThemeStore = create<ThemeStore>((set) => {
  // Initialize from localStorage
  const storedTheme = typeof window !== 'undefined' 
    ? localStorage.getItem('theme-mode')
    : null
  
  const initialDarkMode = storedTheme ? storedTheme === 'dark' : false

  return {
    isDarkMode: initialDarkMode,
    toggleDarkMode: () => {
      set((state) => {
        const newValue = !state.isDarkMode
        localStorage.setItem('theme-mode', newValue ? 'dark' : 'light')
        return { isDarkMode: newValue }
      })
    },
    setDarkMode: (value: boolean) => {
      localStorage.setItem('theme-mode', value ? 'dark' : 'light')
      set({ isDarkMode: value })
    },
  }
})
