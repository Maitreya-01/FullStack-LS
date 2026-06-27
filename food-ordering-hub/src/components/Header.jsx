import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'

export default function Header({ search, onSearchChange, theme, onToggleTheme, totalItems, onOpenCart }) {
  return (
    <header className="sticky top-0 z-30 border-b border-charcoal/8 bg-paper/90 backdrop-blur-md dark:border-paper/8 dark:bg-charcoal/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-chili font-display text-paper">
            NM
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg tracking-wide text-charcoal dark:text-paper">
              Night Market
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-charcoal/45 dark:text-paper/40">
              Stalls open till 2am
            </p>
          </div>
        </div>

        <div className="order-3 w-full sm:order-2 sm:w-auto sm:flex-1">
          <SearchBar value={search} onChange={onSearchChange} />
        </div>

        <div className="order-2 ml-auto flex items-center gap-2 sm:order-3 sm:ml-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <motion.button
            type="button"
            onClick={onOpenCart}
            whileTap={{ scale: 0.95 }}
            aria-label="Open your order ticket"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-paper transition-colors hover:bg-chili dark:bg-paper dark:text-charcoal dark:hover:bg-chili dark:hover:text-paper"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-chili px-1 font-mono text-[11px] font-bold text-paper"
              >
                {totalItems}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  )
}
