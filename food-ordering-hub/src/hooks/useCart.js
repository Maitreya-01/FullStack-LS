import { useMemo, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

const SERVICE_RATE = 0.05 // flat 5% "stall fee" — keeps the maths visibly live

/**
 * Owns every piece of cart state: quantities, totals, and the actions
 * that mutate them. `catalog` is the source of truth for food details
 * (price, name) so the cart itself only ever stores { id: quantity }.
 */
export function useCart(catalog) {
  const [quantities, setQuantities] = useLocalStorage('night-market:cart', {})

  const catalogById = useMemo(() => {
    const map = new Map()
    catalog.forEach((item) => map.set(item.id, item))
    return map
  }, [catalog])

  const addToCart = useCallback((id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }, [setQuantities])

  const incrementItem = useCallback((id) => addToCart(id), [addToCart])

  const decrementItem = useCallback((id) => {
    setQuantities((prev) => {
      const next = { ...prev }
      const current = next[id] || 0
      if (current <= 1) {
        delete next[id]
      } else {
        next[id] = current - 1
      }
      return next
    })
  }, [setQuantities])

  const removeItem = useCallback((id) => {
    setQuantities((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }, [setQuantities])

  const clearCart = useCallback(() => setQuantities({}), [setQuantities])

  const cartItems = useMemo(() => {
    return Object.entries(quantities)
      .map(([id, quantity]) => {
        const food = catalogById.get(id)
        if (!food) return null
        return { ...food, quantity, lineTotal: food.price * quantity }
      })
      .filter(Boolean)
  }, [quantities, catalogById])

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  )

  const serviceFee = useMemo(() => subtotal * SERVICE_RATE, [subtotal])
  const total = useMemo(() => subtotal + serviceFee, [subtotal, serviceFee])

  return {
    quantities,
    cartItems,
    totalItems,
    subtotal,
    serviceFee,
    total,
    addToCart,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  }
}
