import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)
const THEME_KEY = 'navkit:theme'
const MODE_KEY = 'navkit:mode'

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => localStorage.getItem(THEME_KEY) || 'claude')
  const [mode, setModeState] = useState(() => localStorage.getItem(MODE_KEY) || 'light')

  // Doom 64 est toujours sombre
  const effectiveMode = theme === 'doom-64' ? 'dark' : mode

  function setTheme(next) {
    setThemeState(next)
    if (next === 'doom-64') {
      setModeState('dark')
      localStorage.setItem(MODE_KEY, 'dark')
    }
  }

  function setMode(next) {
    if (theme === 'doom-64') return // ignoré : Doom 64 n'a pas de light mode
    setModeState(next)
  }

  useEffect(() => {
    const root = document.documentElement
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark =
      theme === 'doom-64'
        ? true
        : effectiveMode === 'dark' || (effectiveMode === 'system' && prefersDark)

    root.dataset.theme = theme
    root.classList.toggle('dark', isDark)
    root.style.colorScheme = isDark ? 'dark' : 'light'
    localStorage.setItem(THEME_KEY, theme)
    localStorage.setItem(MODE_KEY, effectiveMode)
  }, [theme, effectiveMode])

  useEffect(() => {
    if (theme === 'doom-64' || effectiveMode !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const root = document.documentElement
      root.classList.toggle('dark', mq.matches)
      root.style.colorScheme = mq.matches ? 'dark' : 'light'
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [theme, effectiveMode])

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, mode: effectiveMode, setMode, isDoom: theme === 'doom-64' }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}