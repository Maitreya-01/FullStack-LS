import { useState, useEffect, useRef } from 'react'

/**
 * Generic state-with-persistence hook. Anything that needs to survive
 * a refresh (cart contents, theme choice) reads/writes through this
 * instead of each feature rolling its own localStorage glue.
 */
export function useLocalStorage(key, defaultValue) {
  const isFirstRun = useRef(true)

  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    // Skip the write on mount since we just read this exact value.
    if (isFirstRun.current) {
      isFirstRun.current = false
      return
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can fail (private mode, quota) — the app should still work.
    }
  }, [key, value])

  return [value, setValue]
}
