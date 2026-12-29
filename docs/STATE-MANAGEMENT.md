# State Management

## Redux Toolkit (`src/app/store.js`, `src/features/trips/`)

### `tripsSlice.js`
- **State shape:**
  - `items`: Array of trip objects (hydrated from `localStorage` key `travel_journal_trips_v1`, or `sampleTrips` on first visit).
  - `filters`: `{ searchQuery, category, startDate, endDate, sortBy }`.
- **Reducers:** `addTrip`, `updateTrip` (aliased as `editTrip`), `deleteTrip`, `toggleFavorite`, `setSearchQuery`, `setCategoryFilter`, `setDateFilter`, `setSortBy`, `clearFilters`, `resetToSampleTrips`.

### `tripSelectors.js`
- `selectAllTrips`, `selectTripFilters`, `selectTripById(id)`, `selectFavoriteTrips`.
- `selectFilteredTrips`: Filters by search query (title/place/country), category, and overlapping date range, then sorts a shallow copy without mutating Redux state.
- `selectTravelStats`: Computes `totalTrips`, `uniqueCountries`, `uniqueDestinations`, `totalDays` (via merged date intervals to avoid double-counting overlapping trips), `averageRating`, and `favoriteCount`.
- `selectDetailedStats`: Computes `categoryBreakdown`, `countryBreakdown`, `yearlyActivity`, `highestRatedTrip`, and `mostVisitedCountry`.

## Context API (`src/context/`)

- **`ThemeContext.jsx`:** Supports `dark` (initial default), `light`, and `system` (listens to `prefers-color-scheme: dark`). Persists selection to `localStorage` (`travel_journal_theme`) and toggles `.dark` on `<html>`.
- **`ToastContext.jsx`:** Manages a queue of `success`, `error`, `warning`, and `info` notifications with automatic dismissal and `aria-live="polite"`.
