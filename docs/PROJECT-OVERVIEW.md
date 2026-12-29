# Project Overview — Wanderleaf Travel Journal

## Objectives
Build a frontend-only, editorial-grade travel storytelling web application using React 19, Vite 8, Tailwind CSS v4, Redux Toolkit, Context API, React Router, and IndexedDB.

## Implemented Features
- **Design System:** Warm cream (`#f8f5ee`) and deep forest (`#0d1713` / `#1b3429`) themes with gold accents (`#b8924a` / `#d4af6a`), `Cormorant Garamond` headings, and `Plus Jakarta Sans` body text.
- **Full CRUD:** 4-step guided creation (`/add`), pre-filled editing (`/edit/:id`), and custom modal deletion (`ConfirmModal`).
- **Discovery & Views:** Combined search, category & overlapping date filters, 5 sort modes, Grid & alternating Timeline views.
- **Storytelling & Gallery:** Magazine-style `/trip/:id` article, responsive `Gallery`, and accessible full-screen `Lightbox`.
- **Bonus Features:** Persistent Favourites (`/favorites`) and dynamic Travel Statistics (`/stats`) with interval-merged travel days.
- **Local Persistence:** `localStorage` for trips/theme + `IndexedDB` (`idb://`) for uploaded image Blobs.

## Current Limitations
- No backend sync or cloud backup; data is scoped to the current browser profile.
- No automated E2E browser test suite installed; verification relies on ESLint, Vite production build, and manual browser walkthroughs.
