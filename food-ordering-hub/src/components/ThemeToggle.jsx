import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle }) {
  const isNight = theme === 'night'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isNight ? 'Switch to Day Market' : 'Switch to Night Market'}
      title={isNight ? 'Switch to Day Market' : 'Switch to Night Market'}
      className="flex items-center gap-2 rounded-full border border-charcoal/10 bg-paper px-3 py-2 font-body text-xs font-semibold uppercase tracking-wide text-charcoal/70 transition hover:border-chili/40 hover:text-chili dark:border-paper/15 dark:bg-charcoal-light dark:text-paper/70 dark:hover:text-chili-light"
    >
      {isNight ? <Moon size={14} /> : <Sun size={14} />}
      <span className="hidden sm:inline">{isNight ? 'Night Market' : 'Day Market'}</span>
    </button>
  )
}
