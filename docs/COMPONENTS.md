# Components Reference

## Layout Components
- **`Navbar` (`src/components/layout/Navbar.jsx`):** Sticky top bar with Wanderleaf brand, route links (`Home`, `Explore`, `Timeline`, `Favourites` with live badge, `Statistics`), `Theme` cycle button, `Add Trip` CTA, and accessible mobile menu (`aria-controls="mobile-nav-menu"`).
- **`Footer` (`src/components/layout/Footer.jsx`):** Editorial footer displaying brand summary, quick journal links, and live trip/country counts from `selectTravelStats`.

## Trip Components
- **`HeroSection` (`src/components/trips/HeroSection.jsx`):** Full-bleed hero with golden-hour mountain artwork, headline, `Explore Trips` scroll button, and `Add Your Story` link.
- **`FeaturedDestinations` (`src/components/trips/FeaturedDestinations.jsx`):** Asymmetric editorial showcase selecting up to 3 top-rated/favourited trips from Redux.
- **`TripCard` (`src/components/trips/TripCard.jsx`):** Reusable card displaying `StoredImage` cover, category badge, favourite toggle, place/country, star rating, title, excerpt, date range, duration, and View/Edit/Delete actions.
- **`TripTimeline` (`src/components/trips/TripTimeline.jsx`):** Alternating vertical timeline with Newest/Oldest chronological toggle.
- **`SearchFilterBar` (`src/components/trips/SearchFilterBar.jsx`):** Search input, Grid/Timeline toggle, From/To date filters, sort dropdown, category pills, and active filter reset.

## Form, Gallery & Common Components
- **`TripForm` (`src/components/forms/TripForm.jsx`):** 4-step wizard (`Basic Info`, `Photographs`, `Travel Story`, `Review & Save`) with step validation, drag-and-drop image upload, URL input, and sample artwork picker.
- **`Gallery` (`src/components/gallery/Gallery.jsx`):** Responsive 1/2/3-column image grid with photo count and lightbox triggers.
- **`Lightbox` (`src/components/gallery/Lightbox.jsx`):** Full-screen `role="dialog"` viewer supporting `Escape`, `ArrowLeft`, `ArrowRight`, `Tab` focus trapping, thumbnail strip, and focus restoration.
- **`ConfirmModal` (`src/components/common/ConfirmModal.jsx`):** Accessible deletion confirmation modal with `Tab` focus trapping and focus restoration.
- **`StoredImage` (`src/components/common/StoredImage.jsx`):** Resolves `idb://` references via IndexedDB object URLs with automatic revocation and fallback image support.
