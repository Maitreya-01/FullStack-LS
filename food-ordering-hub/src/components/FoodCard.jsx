import { useState } from 'react'
import { motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { tagMeta } from '../data/foods'

export default function FoodCard({ food, quantity, onAdd, onIncrement, onDecrement }) {
  const [imageFailed, setImageFailed] = useState(false)
  const inCart = quantity > 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-charcoal/8 bg-paper shadow-stall transition-shadow hover:shadow-lg dark:border-paper/8 dark:bg-charcoal-light"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal/5 dark:bg-charcoal">
        {!imageFailed ? (
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-chili/15 via-turmeric/15 to-sage/15 text-5xl">
            {food.emoji}
          </div>
        )}

        {inCart && (
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute right-2 top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-chili px-1.5 font-mono text-xs font-bold text-paper shadow-sm"
          >
            ×{quantity}
          </motion.span>
        )}

        {food.tags?.length > 0 && (
          <div className="absolute bottom-2 left-2 flex gap-1">
            {food.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm ${tagMeta[tag]?.className || 'bg-charcoal/20 text-paper'}`}
              >
                {tagMeta[tag]?.label || tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base leading-tight tracking-wide text-charcoal dark:text-paper">
            {food.name}
          </h3>
          <span className="shrink-0 font-mono text-sm font-bold text-chili dark:text-chili-light">
            ${food.price.toFixed(2)}
          </span>
        </div>
        <p className="line-clamp-2 font-body text-sm text-charcoal/60 dark:text-paper/55">
          {food.description}
        </p>

        <div className="mt-3">
          {!inCart ? (
            <motion.button
              type="button"
              onClick={() => onAdd(food.id)}
              whileTap={{ scale: 0.93, rotate: -2 }}
              className="w-full rounded-xl bg-charcoal py-2 font-body text-sm font-semibold text-paper transition-colors hover:bg-chili dark:bg-chili dark:hover:bg-chili-dark"
            >
              Add to order
            </motion.button>
          ) : (
            <div className="flex items-center justify-between rounded-xl bg-charcoal/5 p-1 dark:bg-paper/10">
              <button
                type="button"
                onClick={() => onDecrement(food.id)}
                aria-label={`Remove one ${food.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper text-charcoal shadow-sm transition hover:text-chili dark:bg-charcoal dark:text-paper"
              >
                <Minus size={14} strokeWidth={2.5} />
              </button>
              <span className="font-mono text-sm font-bold text-charcoal dark:text-paper">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onIncrement(food.id)}
                aria-label={`Add one more ${food.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper text-charcoal shadow-sm transition hover:text-chili dark:bg-charcoal dark:text-paper"
              >
                <Plus size={14} strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
