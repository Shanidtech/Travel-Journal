export const FALLBACK_IMAGE = '/images/trips/fallback.svg';
export const HERO_IMAGE = '/images/trips/hero-journal.svg';

/**
 * Graceful fallback when an image URL or local asset fails to load.
 */
export function handleImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_IMAGE;
}
