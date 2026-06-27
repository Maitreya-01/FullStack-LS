/**
 * Shared empty/zero-result state. Used for both "no search matches"
 * in the grid and "no items yet" in the cart, so the voice and
 * spacing stay consistent wherever the app has nothing to show.
 */
export default function EmptyState({ icon, title, message }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
      <span className="text-4xl" aria-hidden="true">
        {icon}
      </span>
      <p className="font-display text-lg tracking-wide text-charcoal dark:text-paper">{title}</p>
      <p className="max-w-xs text-sm text-charcoal/60 dark:text-paper/50">{message}</p>
    </div>
  )
}
