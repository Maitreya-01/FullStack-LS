import { useState, useCallback, useRef } from 'react'

/**
 * Tiny notification queue. Anything in the app can call `notify(message)`
 * and a toast appears and clears itself — no global event bus needed.
 */
export function useToast() {
  const [toast, setToast] = useState(null)
  const timeoutRef = useRef(null)

  const notify = useCallback((message) => {
    clearTimeout(timeoutRef.current)
    setToast({ message, key: Date.now() })
    timeoutRef.current = setTimeout(() => setToast(null), 1800)
  }, [])

  return { toast, notify }
}
