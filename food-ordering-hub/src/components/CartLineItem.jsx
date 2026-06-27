import { Minus, Plus, Trash2 } from 'lucide-react'

export default function CartLineItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <li className="flex items-start gap-3 py-3">
      <span className="mt-0.5 text-xl leading-none" aria-hidden="true">
        {item.emoji}
      </span>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="font-body text-sm font-semibold text-charcoal">
            {item.name} <span className="font-mono text-charcoal/50">×{item.quantity}</span>
          </p>
          <span className="font-mono text-sm font-bold text-charcoal">
            ${item.lineTotal.toFixed(2)}
          </span>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onDecrement(item.id)}
            aria-label={`Remove one ${item.name}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-charcoal/15 text-charcoal/70 transition hover:border-chili hover:text-chili"
          >
            <Minus size={11} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => onIncrement(item.id)}
            aria-label={`Add one more ${item.name}`}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-charcoal/15 text-charcoal/70 transition hover:border-chili hover:text-chili"
          >
            <Plus size={11} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.name} from order`}
            className="ml-1 flex h-6 w-6 items-center justify-center rounded-md text-charcoal/40 transition hover:text-chili"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </li>
  )
}
