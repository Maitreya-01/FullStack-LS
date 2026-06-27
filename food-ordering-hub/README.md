# Night Market — Mini Food Ordering Hub

A late-night street-food market, built as a single-page React app. Browse
stalls, build an order, watch the ticket total itself live, and "check out"
through a dummy order flow — no backend required.

## Features

**Core requirements**
- **Menu grid** — every card shows a food image (with a graceful emoji
  fallback if the image fails to load), name, price, and an *Add to order*
  button.
- **Cart sidebar** — a slide-in "order ticket" listing each item by name and
  quantity (`Pepperoni Pizza ×2`), with live subtotal / stall fee / total.
- **Live counter** — the bag icon in the header always shows the current
  total item count.

**Extra touches**
- 🎟️ **Order-ticket sidebar** — styled like a printed receipt (monospace
  totals, dashed tear line) instead of a generic drawer.
- 🌙 **Night Market / Day Market** theme toggle — a light/dark switch
  reskinned to actually mean something for this subject, persisted across
  visits.
- 🔍 **Search + category filters**, both driven from the same data file —
  add a dish with a new category and the filter row updates itself.
- 💾 **Persistent cart** — items, quantities, and theme survive a refresh via
  `localStorage` (through a small reusable `useLocalStorage` hook).
- 🧾 **Dummy checkout modal** — pickup/delivery choice, an optional note, and
  a "stamped" success state, all client-side.
- 🎬 **Micro-animations** via Framer Motion — card mount/exit transitions,
  a stamp-style tap on Add, a spring-in cart drawer, animated toasts.
- ♿ Visible keyboard focus states and `prefers-reduced-motion` support.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom palette/type tokens — see `tailwind.config.js`)
- Framer Motion for animation
- lucide-react for icons
- No backend — all "ordering" is local state + `localStorage`

## Project structure

```
food-ordering-hub/
├── public/images/         # favicon + static assets
├── src/
│   ├── data/foods.js       # the menu — single source of truth
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useCart.js      # cart state, totals, actions
│   │   ├── useTheme.js     # Night/Day theme persistence
│   │   └── useToast.js     # toast notifications
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── FoodCard.jsx
│   │   ├── MenuGrid.jsx
│   │   ├── CartSidebar.jsx
│   │   ├── CartLineItem.jsx
│   │   ├── CheckoutModal.jsx
│   │   ├── Toast.jsx
│   │   └── EmptyState.jsx
│   ├── App.jsx              # global state, wires everything together
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Pushing this to your own GitHub repo

1. Create a new, empty repository on GitHub (don't initialize it with a
   README — this project already has one).
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Night Market food ordering hub"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. If you prototyped further changes in Figma Make, you can also connect
   your GitHub account there and push directly — see
   [Figma's guide](https://help.figma.com/hc/en-us/articles/35463818346647-Push-from-Figma-Make-to-GitHub).

## Notes on design decisions

- The menu data lives in one file (`src/data/foods.js`) with no values
  duplicated elsewhere — categories, tags, and filters are all *derived*
  from it at runtime rather than hardcoded, so adding a dish is a one-place
  edit.
- Cart math (subtotal, 5% stall fee, total) is recomputed from `quantities`
  on every render via `useMemo` in `useCart` — there's no stored "total"
  that could drift out of sync.
- Food images are loaded from Unsplash; an `onError` handler swaps in a
  themed emoji card if an image fails, so the layout never breaks.
