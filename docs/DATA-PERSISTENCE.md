# Data Persistence & Image Storage

## 1. Trip & Theme Persistence (`localStorage`)

- **Trips (`travel_journal_trips_v1`):** `store.subscribe()` in `src/app/store.js` persists `state.trips.items` whenever the trips array reference changes. `src/utils/storage.js` wraps `JSON.parse` / `JSON.stringify` in `try/catch` so corrupted JSON safely falls back without crashing.
- **Theme (`travel_journal_theme`):** Persisted by `ThemeContext` and read pre-paint in `index.html` to prevent theme flash on load.

## 2. IndexedDB Image Storage (`src/services/imageStorage.js`)

- **Database:** `wanderleaf_travel_journal_db` (version `1`), object store `images` (`keyPath: 'id'`).
- **Record Structure:** `{ id, blob, mimeType, createdAt }`.
- **Serializable References:** Redux stores `idb://<id>` strings instead of `File` or `Blob` objects.
- **Retrieval & Memory Safety:** `StoredImage.jsx` fetches the `Blob` for `idb://` sources, creates a temporary URL via `URL.createObjectURL(blob)`, and revokes it in the `useEffect` cleanup on unmount or `src` change.
- **Reference-Safe Cleanup:** `cleanupUnreferencedImages(candidateRefs, remainingTrips)` runs on trip deletion and trip editing. It scans all remaining trips for `idb://` references and deletes an IndexedDB record only when no other trip uses it.
- **Compatibility:** Supports `/images/...` local sample assets, `http(s)://...` URLs, `data:image/...` URLs, and `idb://...` references simultaneously, falling back to `/images/trips/fallback.svg` on errors.
