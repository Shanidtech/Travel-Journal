import { isIdbImageRef } from '../services/imageStorage';

export const FALLBACK_IMAGE = '/images/trips/fallback.svg';
export const HERO_IMAGE = '/images/trips/hero-journal.svg';
export const MAX_IMAGE_FILE_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB

export const SAMPLE_LOCAL_IMAGES = [
  { label: 'Kyoto Sunset', path: '/images/trips/kyoto-cover.svg' },
  { label: 'Arashiyama Bamboo', path: '/images/trips/kyoto-bamboo.svg' },
  { label: 'Kyoto Temple', path: '/images/trips/kyoto-temple.svg' },
  { label: 'Dolomites Peaks', path: '/images/trips/dolomites-cover.svg' },
  { label: 'Alpine Rifugio', path: '/images/trips/dolomites-hut.svg' },
  { label: 'Ravello Coast', path: '/images/trips/ravello-cover.svg' },
  { label: 'Oaxaca Dusk', path: '/images/trips/oaxaca-cover.svg' },
  { label: 'Patagonia Spires', path: '/images/trips/patagonia-cover.svg' },
  { label: 'Lisbon Tiles', path: '/images/trips/lisbon-cover.svg' },
];

/**
 * Graceful fallback when an image URL or local asset fails to load.
 */
export function handleImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_IMAGE;
}

/**
 * Validate whether an image source is a local path, data URL, idb:// ref, or valid http(s) URL.
 */
export function isValidImageSource(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/images/')) return true;
  if (trimmed.startsWith('data:image/')) return true;
  if (isIdbImageRef(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Validate a user-selected image File for MIME type and size.
 */
export function validateImageFile(file) {
  if (!file) {
    return 'No file selected.';
  }
  if (!file.type || !file.type.startsWith('image/')) {
    return `"${file.name}" is not a supported image file.`;
  }
  if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the 4 MB size limit.`;
  }
  return null;
}

/**
 * Read a user-selected image File into a serializable Data URL.
 */
export function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const validationError = validateImageFile(file);
    if (validationError) {
      reject(new Error(validationError));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`Failed to read "${file.name}".`));
    reader.readAsDataURL(file);
  });
}
