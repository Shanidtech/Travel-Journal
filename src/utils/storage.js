export const STORAGE_KEYS = {
  TRIPS: 'travel_journal_trips_v1',
  THEME: 'travel_journal_theme',
};

/**
 * Safely parse JSON from localStorage, returning fallback on error or missing key.
 * @template T
 * @param {string} key
 * @param {T} fallback
 * @returns {T}
 */
export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely serialize and store JSON in localStorage.
 * @param {string} key
 * @param {unknown} value
 * @returns {boolean}
 */
export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
