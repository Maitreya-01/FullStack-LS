import { AnimatePresence } from 'framer-motion'
import FoodCard from './FoodCard'
import EmptyState from './EmptyState'

export default function MenuGrid({ foods, quantities, onAdd, onIncrement, onDecrement }) {
  if (foods.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No stalls match that"
        message="Try another search term or pick a different category from the row above."
      />
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            quantity={quantities[food.id] || 0}
            onAdd={onAdd}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
