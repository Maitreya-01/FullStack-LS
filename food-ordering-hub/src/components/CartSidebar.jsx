import { AnimatePresence, motion } from 'framer-motion'
import { X, Ticket } from 'lucide-react'
import CartLineItem from './CartLineItem'
import EmptyState from './EmptyState'

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  totalItems,
  subtotal,
  serviceFee,
  total,
  onIncrement,
  onDecrement,
  onRemove,
  onCheckout,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-charcoal/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            role="dialog"
            aria-label="Your order ticket"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-paper text-charcoal shadow-ticket"
          >
            <header className="flex items-start justify-between gap-3 px-5 pb-4 pt-5">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-charcoal/45">
                  <Ticket size={12} /> Order ticket · Stall 07
                </p>
                <h2 className="font-display text-2xl tracking-wide text-charcoal">Your Order</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal/50 transition hover:bg-charcoal/5 hover:text-chili"
              >
                <X size={18} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5">
              {cartItems.length === 0 ? (
                <EmptyState
                  icon="🧾"
                  title="Ticket's empty"
                  message="Grab something from the stalls — it'll print right here."
                />
              ) : (
                <ul className="divide-y divide-dashed divide-charcoal/15">
                  {cartItems.map((item) => (
                    <CartLineItem
                      key={item.id}
                      item={item}
                      onIncrement={onIncrement}
                      onDecrement={onDecrement}
                      onRemove={onRemove}
                    />
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <footer className="border-t border-dashed border-charcoal/20 px-5 py-4">
                <div className="space-y-1.5 font-mono text-sm text-charcoal/70">
                  <div className="flex justify-between">
                    <span>
                      Subtotal · {totalItems} {totalItems === 1 ? 'item' : 'items'}
                    </span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stall fee (5%)</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-charcoal/15 pt-1.5 font-bold text-charcoal">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={onCheckout}
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 w-full rounded-xl bg-chili py-3 font-body text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-chili-dark"
                >
                  Place order — ${total.toFixed(2)}
                </motion.button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
