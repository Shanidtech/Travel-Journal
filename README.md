# Wanderleaf — Editorial Travel Journal

An editorial travel storytelling platform built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Redux Toolkit**, **React Router v7**, and **IndexedDB**. Wanderleaf lets travelers record journeys, organize photographs, browse chronological timelines, favourite destinations, and view dynamic travel statistics—all persisted locally in the browser with no backend required.

---

## Key Features

- **Editorial Homepage & Hero:** Warm cream, forest green, and gold design tokens with `Cormorant Garamond` display headings and `Plus Jakarta Sans` body typography.
- **Featured Dispatches:** Dynamically highlights top-rated and favourited journeys from Redux state.
- **Grid & Vertical Timeline Views:** Toggle seamlessly between a responsive card grid and an alternating chronological timeline with Newest/Oldest sorting.
- **4-Step Guided Trip Form (`/add` & `/edit/:id`):** Basic Info, Photographs (local file upload, drag-and-drop, image URLs, sample artwork), Travel Story, and Review & Save with field-level validation.
- **Cinematic Trip Details & Lightbox (`/trip/:id`):** Full-width cover hero, editorial article layout, responsive photo gallery, and accessible full-screen lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, focus trapping, and scroll locking).
- **Advanced Discovery:** Combined search (title, destination, country), category filter, overlapping date-range filter, and 5 sorting modes.
- **Favourites & Dynamic Statistics (`/favorites`, `/stats`):** Persistent favourite status, deduplicated travel-day interval merging, category/country breakdowns, and yearly activity charts.
- **IndexedDB Image Storage:** Stores uploaded image Blobs in IndexedDB via `idb://<id>` references with automatic object URL cleanup and unreferenced image garbage collection.
- **Dark, Light & System Themes:** Initial dark mode default with live system-preference detection and persistent user choice.

---

## Technology Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| **UI Framework** | `react`, `react-dom` | `^19.3.1` |
| **Build Tool** | `vite`, `@vitejs/plugin-react` | `^8.4.5` / `^6.3.1` |
| **Styling** | `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` |
| **State Management** | `@reduxjs/toolkit`, `react-redux` | `^2.17.0` / `^9.3.3` |
| **Routing** | `react-router-dom` | `^7.18.8` |
| **Icons** | `lucide-react` | `^1.96.0` |
| **Linting** | `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | `^10.17.0` |

---

## Screenshots

Visual screenshots of the running application are tracked in [`screenshots/README.md`](./screenshots/README.md). Capture and place PNGs in `screenshots/` following the checklist before final submission.

---

## Installation & Running Locally

### Prerequisites
- **Node.js** `>= 20.19` or `>= 22.12` (recommended for Vite 8)
- **npm** `>= 10`

### Setup
```bash
git clone https://github.com/Shanidtech/Travel-Journal.git
cd Travel-Journal
npm install
```

### Environment & Configuration
No `.env` file or external API keys are required. All trip records, theme preferences, and uploaded image Blobs are stored locally in the browser (`localStorage` and `IndexedDB`).

### Development Server
```bash
npm run dev
```

### Linting & Production Build
```bash
npm run lint
npm run build
npm run preview
```

---

## Folder Structure

```text
Travel-Journal/
├── docs/                          # Architecture, state, persistence, QA & guides
├── public/images/trips/           # Sample editorial SVG artwork & fallback image
├── screenshots/                   # Submission screenshot checklist
├── src/
│   ├── app/store.js               # Redux store & localStorage subscription
│   ├── components/
│   │   ├── common/                # ConfirmModal, StoredImage
│   │   ├── forms/                 # TripForm (4-step wizard)
│   │   ├── gallery/               # Gallery, Lightbox
│   │   ├── layout/                # Navbar, Footer
│   │   └── trips/                 # HeroSection, FeaturedDestinations, TripCard, TripTimeline, SearchFilterBar
│   ├── context/                   # contexts.js, ThemeContext.jsx, ToastContext.jsx
│   ├── data/sampleTrips.js        # 6 initial curated sample trips & categories
│   ├── features/trips/            # tripsSlice.js, tripSelectors.js
│   ├── hooks/                     # useTheme.js, useToast.js, useImageUpload.js
│   ├── pages/                     # HomePage, AddTripPage, EditTripPage, TripDetailsPage, FavoritesPage, StatsPage, NotFoundPage
│   ├── routes/AppRoutes.jsx       # Route definitions
│   ├── services/imageStorage.js   # IndexedDB Blob storage & cleanup
│   ├── utils/                     # date.js, images.js, storage.js, validation.js
│   ├── App.jsx
│   ├── index.css                  # Tailwind v4 tokens & editorial primitives
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Application Routes

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero, featured dispatches, summary strip, search/filter, Grid & Timeline |
| `/add` | `AddTripPage` | 4-step guided form to create a new trip |
| `/trip/:id` | `TripDetailsPage` | Editorial article view, gallery, lightbox, favourite/edit/delete |
| `/edit/:id` | `EditTripPage` | Pre-filled 4-step form preserving existing gallery & favourite status |
| `/favorites` | `FavoritesPage` | Filtered grid of favourited trips |
| `/stats` | `StatsPage` | Dynamic KPIs, category/country/yearly breakdowns & highlights |
| `*` | `NotFoundPage` | Designed 404 fallback page |

---

## Architecture & Persistence Overview

- **Redux Toolkit (`src/app/store.js`, `src/features/trips/`):** Owns all trip data, filter/sort criteria, memoized `createSelector` queries (`selectFilteredTrips`, `selectTravelStats`, `selectDetailedStats`), and subscribes to sync `trips.items` to `localStorage` (`travel_journal_trips_v1`).
- **Context API (`src/context/`):** `ThemeContext` manages `dark` / `light` / `system` theme preference (`travel_journal_theme`), and `ToastContext` manages auto-dismissing `aria-live="polite"` notifications.
- **IndexedDB (`src/services/imageStorage.js`):** Stores uploaded `Blob` files in database `wanderleaf_travel_journal_db` (`images` store) and keeps only serializable `idb://<id>` references inside Redux state. `StoredImage` resolves `idb://` references to temporary object URLs and revokes them on unmount. `cleanupUnreferencedImages` deletes orphaned records only when no remaining trip references them.
- **Validation & Error Handling:** Step-by-step and full-form validation (`src/utils/validation.js`), 4 MB file size and MIME checks (`src/utils/images.js`), safe JSON parsing (`src/utils/storage.js`), and graceful fallback rendering (`/images/trips/fallback.svg`).

---

## Responsive Design & Accessibility

- Tested design tokens and layouts for `375px` mobile, `768px` tablet, and `1280px` desktop with `overflow-x-hidden` protection.
- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), `Tab` focus trapping and focus restoration in `ConfirmModal` and `Lightbox`, `role="alert"` form errors, and `prefers-reduced-motion` support.

---

## Documentation

Detailed documentation is available in `docs/`:
- [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- [`COMPONENTS.md`](./docs/COMPONENTS.md)
- [`STATE-MANAGEMENT.md`](./docs/STATE-MANAGEMENT.md)
- [`DATA-PERSISTENCE.md`](./docs/DATA-PERSISTENCE.md)
- [`USER-GUIDE.md`](./docs/USER-GUIDE.md)
- [`PROJECT-OVERVIEW.md`](./docs/PROJECT-OVERVIEW.md)
- [`TEST-REPORT.md`](./docs/TEST-REPORT.md)
- [`ACCESSIBILITY.md`](./docs/ACCESSIBILITY.md)
- [`RESPONSIVE-DESIGN.md`](./docs/RESPONSIVE-DESIGN.md)

---

## Known Limitations & Future Improvements

- **Frontend-only storage:** Data lives in the user's browser (`localStorage` + `IndexedDB`); clearing site data removes custom trips and uploaded images.
- **Future improvements:** JSON/ZIP archive export & import, interactive map visualization, and automated browser E2E tests (Playwright).

---

## Author & Repository

- **Author:** Shanid (`Shanidtech`)
- **Repository:** [https://github.com/Shanidtech/Travel-Journal](https://github.com/Shanidtech/Travel-Journal.git)
- **License:** Private / Educational Project
