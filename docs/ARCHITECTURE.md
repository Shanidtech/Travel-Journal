# Architecture — Wanderleaf Travel Journal

## System Overview

Wanderleaf is a client-side React 19 single-page application built with Vite 8 and Tailwind CSS v4. It separates domain data (Redux Toolkit), transient UI state (React Context), and binary image persistence (IndexedDB).

```mermaid
flowchart TB
  Main["main.jsx (Provider, ThemeProvider, ToastProvider, BrowserRouter)"] --> App["App.jsx (Skip Link, Navbar, AppRoutes, Footer)"]
  App --> Pages["Pages (Home, Add, Edit, Details, Favorites, Stats, 404)"]
  Pages --> Redux["Redux Store (tripsSlice + tripSelectors)"]
  Pages --> Contexts["Context API (ThemeContext, ToastContext)"]
  Redux <--> LS["localStorage (travel_journal_trips_v1)"]
  Pages --> IDB["IndexedDB (wanderleaf_travel_journal_db / images)"]
  Contexts <--> LSTheme["localStorage (travel_journal_theme)"]
```

## Routing Architecture

Defined in `src/routes/AppRoutes.jsx`:
- `/` → `HomePage`
- `/add` → `AddTripPage`
- `/trip/:id` → `TripDetailsPage`
- `/edit/:id` → `EditTripPage`
- `/favorites` → `FavoritesPage`
- `/stats` → `StatsPage`
- `*` → `NotFoundPage`

## Separation of Concerns

| Layer | Responsibility | Location |
| :--- | :--- | :--- |
| **Pages** | Route-level composition and navigation | `src/pages/` |
| **Components** | Reusable UI building blocks | `src/components/` |
| **State (Data)** | Trips CRUD, filters, memoized stats | `src/features/trips/`, `src/app/store.js` |
| **State (UI)** | Theme mode and toast notifications | `src/context/` |
| **Hooks** | Ergonomic wrappers for context & uploads | `src/hooks/` |
| **Services** | IndexedDB Blob storage & cleanup | `src/services/imageStorage.js` |
| **Utilities** | Date formatting, validation, storage JSON | `src/utils/` |
