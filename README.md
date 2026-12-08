# Custom Web App 1

A production-ready React + TypeScript single-page application.

## Tech Stack

| Layer | Choice | Pinned version |
|---|---|---|
| Framework | React | 19.3.1 |
| Language | TypeScript | 5.9.3 |
| UI | Tailwind CSS v4 | 4.3.5 |
| State | Redux Toolkit + React-Redux | 2.16.0 / 9.3.1 |
| Bundler | Vite | 8.4.1 |
| Linter | ESLint (flat config) | 9.39.5 |
| Formatter | Prettier | 3.10.2 |

> **TypeScript version note:** TypeScript 7.x is the latest release on npm but the broader tooling ecosystem (`@typescript-eslint`, Vite plugins) has not yet published peer-dependency support for it. This scaffold pins TypeScript 5.9.3, which is the highest version the full toolchain supports. Upgrade TypeScript once `@typescript-eslint` publishes a 7.x-compatible release.

> **ESLint version note:** ESLint 10.x is the latest release, but `eslint-plugin-react` currently declares peer-dependency support only up to `^9.7`. This scaffold uses ESLint 9.39.5. Upgrade once the plugin adds ESLint 10 support.

## Project Structure

```
src/
├── app/
│   ├── hooks.ts        # Typed useAppDispatch / useAppSelector
│   └── store.ts        # Redux store (add slice reducers here)
├── assets/             # Static assets (images, fonts, …)
├── components/         # Shared presentational components
├── features/           # Redux slices + feature-scoped components
├── pages/              # Route-level page components
├── App.tsx             # Root component
├── main.tsx            # Entry point – mounts Redux Provider
├── index.css           # Global styles (@import "tailwindcss")
└── vite-env.d.ts       # Vite client type references
```

## Getting Started

```bash
npm install
npm run dev        # start dev server on http://localhost:5173
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check then produce optimised production bundle in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run `tsc --noEmit` without building |
| `npm run lint` | Run ESLint across all source files |
| `npm run lint:fix` | Auto-fix lint issues where possible |
| `npm run format` | Auto-format with Prettier |
| `npm run format:check` | Check formatting (useful in CI) |

## Adding Redux State

1. Create a slice file in `src/features/<feature>/`:

```ts
// src/features/counter/counterSlice.ts
import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
  },
})

export const { increment } = counterSlice.actions
export default counterSlice.reducer
```

2. Register it in `src/app/store.ts`:

```ts
import counterReducer from '@/features/counter/counterSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})
```

3. Use the typed hooks from `src/app/hooks.ts` in components.

## FreshPlate Dashboard

The app ships a fully functional admin dashboard with realistic in-memory sample data. No backend setup is needed — data loads from the built-in mock layer by default.

### Running the app

```bash
npm install
npm run dev        # http://localhost:5173
```

### Connecting a real API

Set `VITE_API_URL` to your backend's origin in a `.env.local` file:

```
VITE_API_URL=http://localhost:3000
```

The API client falls back to mock data automatically if the variable is unset or the backend is unreachable.

### API endpoints consumed

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/dashboard/summary` | Stat card metrics |
| `GET` | `/api/dashboard/weekly-orders` | Last 7 days order counts |
| `GET` | `/api/dashboard/top-meals?limit=4` | Top meal plans by order volume |
| `GET` | `/api/orders?status=&search=&page=&pageSize=` | Paginated + filtered orders |
| `POST` | `/api/orders` | Create order `{ customerId, mealId }` |
| `PATCH` | `/api/orders/{id}/status` | Update order status |
| `GET` | `/api/meals` | List all meal plans |
| `GET` | `/api/customers` | List all customers |

### Source layout

```
src/
├── lib/
│   ├── types.ts       # Domain TypeScript interfaces
│   ├── mockData.ts    # In-memory seed data + computation functions
│   └── apiClient.ts   # Typed API client (falls back to mock)
├── features/
│   ├── dashboard/     # dashboardSlice (summary, weekly, topMeals, recent)
│   └── orders/        # ordersSlice (paginated list, create, status update)
├── components/
│   ├── Layout.tsx     # Sidebar + header shell
│   ├── StatCard.tsx   # KPI tile
│   ├── WeeklyChart.tsx# SVG bar chart
│   ├── TopMeals.tsx   # Horizontal progress bars
│   ├── OrdersTable.tsx# Data table with badges + skeletons
│   ├── OrderControls.tsx # Search / filter / pagination / new-order button
│   └── NewOrderModal.tsx # Create-order form modal
└── pages/
    ├── DashboardPage.tsx
    └── OrdersPage.tsx
```

## Security Audit

Audited 2026-12-08 with `npm audit`. **0 vulnerabilities found.**
