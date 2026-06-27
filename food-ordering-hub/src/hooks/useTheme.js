import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

/**
 * "Night Market" (dark) vs "Day Market" (light) — a theme toggle that
 * actually means something for this subject, rather than a generic
 * light/dark switch bolted onto the corner.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage('night-market:theme', 'night')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'night') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'night' ? 'day' : 'night'))

  return { theme, toggleTheme }
}
