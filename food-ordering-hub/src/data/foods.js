// Central data source for the menu. Components stay dumb and simply
// render whatever lives here — add a stall item and it shows up
// everywhere (grid, filters, search, cart) with zero other edits.

export const foods = [
  {
    id: 'pz-pepperoni',
    name: 'Pepperoni Pizza',
    description: 'Charred crust, mozzarella, fennel-spiced pepperoni.',
    price: 9.5,
    category: 'Pizza',
    tags: ['popular'],
    emoji: '🍕',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pz-margherita',
    name: 'Margherita Pizza',
    description: 'San Marzano tomato, basil, fresh fior di latte.',
    price: 8.5,
    category: 'Pizza',
    tags: ['veg'],
    emoji: '🍕',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bg-classic',
    name: 'Smash Burger',
    description: 'Double smashed patty, cheddar, pickles, stall sauce.',
    price: 8.0,
    category: 'Burgers',
    tags: ['popular'],
    emoji: '🍔',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bg-veggie',
    name: 'Black Bean Burger',
    description: 'Charred black bean patty, slaw, smoked aioli.',
    price: 7.5,
    category: 'Burgers',
    tags: ['veg'],
    emoji: '🍔',
    image:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'mx-tacos',
    name: 'Al Pastor Tacos',
    description: 'Three corn tortillas, pineapple, pickled onion.',
    price: 7.0,
    category: 'Mexican',
    tags: ['spicy', 'popular'],
    emoji: '🌮',
    image:
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'as-ramen',
    name: 'Tonkotsu Ramen',
    description: 'Slow-simmered pork broth, chashu, soft egg.',
    price: 10.0,
    category: 'Asian',
    tags: ['popular'],
    emoji: '🍜',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'as-sushi',
    name: 'Salmon Sushi Set',
    description: 'Eight pieces nigiri, soy, pickled ginger.',
    price: 11.5,
    category: 'Asian',
    tags: [],
    emoji: '🍣',
    image:
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sd-fries',
    name: 'Stall Fries',
    description: 'Double-fried, chili salt, lime crema.',
    price: 4.5,
    category: 'Sides',
    tags: ['veg', 'spicy'],
    emoji: '🍟',
    image:
      'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sd-salad',
    name: 'Charred Corn Salad',
    description: 'Lime, cotija, chili, fresh coriander.',
    price: 5.5,
    category: 'Sides',
    tags: ['veg'],
    emoji: '🥗',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sw-donut',
    name: 'Glazed Donut',
    description: 'Yeasted dough, vanilla glaze, sea salt.',
    price: 3.0,
    category: 'Sweets',
    tags: ['veg'],
    emoji: '🍩',
    image:
      'https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sw-icecream',
    name: 'Brown Butter Ice Cream',
    description: 'Hand-churned, toasted pecan, caramel swirl.',
    price: 4.0,
    category: 'Sweets',
    tags: ['veg', 'popular'],
    emoji: '🍦',
    image:
      'https://images.unsplash.com/photo-1497034825429-c343d7c6a68a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dr-lemonade',
    name: 'Chili Mango Lemonade',
    description: 'Fresh mango, lime, a whisper of chili.',
    price: 3.5,
    category: 'Drinks',
    tags: ['veg'],
    emoji: '🥤',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dr-coffee',
    name: 'Iced Stall Coffee',
    description: 'Cold brew, condensed milk, over ice.',
    price: 3.0,
    category: 'Drinks',
    tags: ['veg'],
    emoji: '🧊',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pa-carbonara',
    name: 'Late-Night Carbonara',
    description: 'Guanciale, pecorino, cracked black pepper.',
    price: 9.0,
    category: 'Pasta',
    tags: ['popular'],
    emoji: '🍝',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
  },
]

// Tag metadata kept alongside the data it describes — adding a new
// tag to a food item automatically picks up its label/color here.
export const tagMeta = {
  popular: { label: 'Popular', className: 'bg-turmeric/20 text-turmeric' },
  veg: { label: 'Veg', className: 'bg-sage/20 text-sage' },
  spicy: { label: 'Spicy', className: 'bg-chili/20 text-chili-light' },
}
