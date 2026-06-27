import { useMemo, useState } from 'react'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import MenuGrid from './components/MenuGrid'
import CartSidebar from './components/CartSidebar'
import CheckoutModal from './components/CheckoutModal'
import Toast from './components/Toast'
import { foods } from './data/foods'
import { useCart } from './hooks/useCart'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'

export default function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const { theme, toggleTheme } = useTheme()
  const { toast, notify } = useToast()
  const {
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
  } = useCart(foods)

  // Categories are derived from the data, never hand-typed — add a
  // new stall item with a new category and the filter row updates itself.
  const categories = useMemo(() => {
    const unique = new Set(foods.map((food) => food.category))
    return ['All', ...Array.from(unique)]
  }, [])

  const filteredFoods = useMemo(() => {
    const term = search.trim().toLowerCase()
    return foods.filter((food) => {
      const matchesCategory = activeCategory === 'All' || food.category === activeCategory
      const matchesSearch =
        term.length === 0 ||
        food.name.toLowerCase().includes(term) ||
        food.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [search, activeCategory])

  const handleAdd = (id) => {
    addToCart(id)
    const food = foods.find((item) => item.id === id)
    if (food) notify(`${food.name} added to your ticket`)
  }

  const handleCheckoutConfirm = () => {
    clearCart()
    notify('Order sent to the stall — see you soon!')
  }

  return (
    <div className="min-h-screen bg-paper font-body text-charcoal transition-colors dark:bg-charcoal dark:text-paper">
      <Header
        search={search}
        onSearchChange={setSearch}
        theme={theme}
        onToggleTheme={toggleTheme}
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10">
        <section className="mb-10">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-chili">
            <span className="inline-block h-1.5 w-1.5 animate-flicker rounded-full bg-chili" />
            Open now · 12 stalls
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl leading-[1.05] tracking-wide text-charcoal sm:text-5xl dark:text-paper">
            What's cooking tonight?
          </h1>
          <p className="mt-3 max-w-md font-body text-charcoal/60 dark:text-paper/55">
            One ticket, every stall. Add as much as you like — quantities and totals
            keep themselves up to date.
          </p>
        </section>

        <section className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryFilter categories={categories} active={activeCategory} onSelect={setActiveCategory} />
          <p className="font-mono text-xs text-charcoal/45 dark:text-paper/40">
            {filteredFoods.length} {filteredFoods.length === 1 ? 'dish' : 'dishes'}
          </p>
        </section>

        <MenuGrid
          foods={filteredFoods}
          quantities={quantities}
          onAdd={handleAdd}
          onIncrement={incrementItem}
          onDecrement={decrementItem}
        />
      </main>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        totalItems={totalItems}
        subtotal={subtotal}
        serviceFee={serviceFee}
        total={total}
        onIncrement={incrementItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onCheckout={() => {
          setIsCartOpen(false)
          setIsCheckoutOpen(true)
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        totalItems={totalItems}
        total={total}
        onConfirm={handleCheckoutConfirm}
      />

      <Toast toast={toast} />
    </div>
  )
}
