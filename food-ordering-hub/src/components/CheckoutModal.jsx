import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, MapPin, Bike, Stamp } from 'lucide-react'

const FULFILMENT_OPTIONS = [
  { id: 'pickup', label: 'Pickup', icon: MapPin, note: 'Ready in ~12 min' },
  { id: 'delivery', label: 'Delivery', icon: Bike, note: 'Arrives in ~30 min' },
]

export default function CheckoutModal({ isOpen, onClose, cartItems, totalItems, total, onConfirm }) {
  const [fulfilment, setFulfilment] = useState('pickup')
  const [note, setNote] = useState('')
  const [stage, setStage] = useState('review') // 'review' | 'success'

  // Reset to a clean ticket every time the modal is opened fresh.
  useEffect(() => {
    if (isOpen) {
      setStage('review')
      setFulfilment('pickup')
      setNote('')
    }
  }, [isOpen])

  const handleConfirm = () => {
    setStage('success')
  }

  const handleDone = () => {
    onConfirm()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl bg-paper p-6 text-charcoal shadow-stall"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="absolute right-4 top-4 text-charcoal/40 transition hover:text-chili"
            >
              <X size={18} />
            </button>

            {stage === 'review' ? (
              <>
                <p className="font-mono text-[11px] uppercase tracking-widest text-charcoal/45">
                  Checkout
                </p>
                <h2 className="font-display text-2xl tracking-wide">Confirm your order</h2>
                <p className="mt-1 font-body text-sm text-charcoal/60">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} · ${total.toFixed(2)} · this is a demo, no payment is taken.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {FULFILMENT_OPTIONS.map(({ id, label, icon: Icon, note: optionNote }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFulfilment(id)}
                      className={`flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition ${
                        fulfilment === id
                          ? 'border-chili bg-chili/10'
                          : 'border-charcoal/12 hover:border-charcoal/25'
                      }`}
                    >
                      <Icon size={16} className={fulfilment === id ? 'text-chili' : 'text-charcoal/60'} />
                      <span className="font-body text-sm font-semibold">{label}</span>
                      <span className="font-mono text-[11px] text-charcoal/50">{optionNote}</span>
                    </button>
                  ))}
                </div>

                <label className="mt-4 block">
                  <span className="font-body text-xs font-semibold uppercase tracking-wide text-charcoal/50">
                    Note for the stall (optional)
                  </span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Extra chili, no coriander…"
                    className="mt-1.5 w-full rounded-lg border border-charcoal/15 bg-white/40 px-3 py-2 font-body text-sm outline-none focus:border-chili focus:ring-2 focus:ring-chili/25"
                  />
                </label>

                <motion.button
                  type="button"
                  onClick={handleConfirm}
                  whileTap={{ scale: 0.97 }}
                  className="mt-5 w-full rounded-xl bg-chili py-3 font-body text-sm font-semibold text-paper transition-colors hover:bg-chili-dark"
                >
                  Confirm order — ${total.toFixed(2)}
                </motion.button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center py-4 text-center"
              >
                <motion.span
                  initial={{ scale: 0.4, rotate: -25, opacity: 0 }}
                  animate={{ scale: 1, rotate: -8, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-sage text-sage"
                >
                  <Stamp size={28} />
                </motion.span>
                <h2 className="mt-4 font-display text-2xl tracking-wide">Order stamped!</h2>
                <p className="mt-1 max-w-[16rem] font-body text-sm text-charcoal/60">
                  {fulfilment === 'pickup'
                    ? 'Head to Stall 07 in about 12 minutes.'
                    : 'Your rider will be there in about 30 minutes.'}
                </p>
                <button
                  type="button"
                  onClick={handleDone}
                  className="mt-5 w-full rounded-xl bg-charcoal py-3 font-body text-sm font-semibold text-paper transition-colors hover:bg-chili"
                >
                  Back to the stalls
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
