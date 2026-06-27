export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
      {categories.map((category) => {
        const isActive = active === category
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`rounded-full border px-4 py-1.5 font-body text-sm font-medium transition-colors ${
              isActive
                ? 'border-chili bg-chili text-paper shadow-sm'
                : 'border-charcoal/10 bg-transparent text-charcoal/70 hover:border-chili/40 hover:text-chili dark:border-paper/15 dark:text-paper/70 dark:hover:border-chili/50 dark:hover:text-chili-light'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
