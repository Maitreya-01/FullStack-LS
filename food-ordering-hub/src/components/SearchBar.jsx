import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-sm">
      <Search
        size={16}
        strokeWidth={2.5}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-paper/40"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search the stalls…"
        aria-label="Search the menu"
        className="w-full rounded-full border border-charcoal/10 bg-paper py-2.5 pl-9 pr-9 font-body text-sm text-charcoal placeholder:text-charcoal/40 outline-none transition focus:border-chili focus:ring-2 focus:ring-chili/30 dark:border-paper/10 dark:bg-charcoal-light dark:text-paper dark:placeholder:text-paper/40 dark:focus:border-chili"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 transition hover:text-chili dark:text-paper/40 dark:hover:text-chili"
        >
          <X size={16} strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}
