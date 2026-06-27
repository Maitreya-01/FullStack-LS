import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Toast({ toast }) {
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-paper shadow-stall dark:bg-paper dark:text-charcoal"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage text-paper">
              <Check size={12} strokeWidth={3} />
            </span>
            <span className="font-body text-sm font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
