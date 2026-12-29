const DB_NAME = 'wanderleaf_travel_journal_db';
const DB_VERSION = 1;
const STORE_NAME = 'images';
export const IDB_PREFIX = 'idb://';

export function isIdbImageRef(value) {
  return typeof value === 'string' && value.startsWith(IDB_PREFIX);
}

export function extractIdbId(ref) {
  if (!isIdbImageRef(ref)) return null;
  return ref.slice(IDB_PREFIX.length);
}

function isIndexedDbAvailable() {
  return typeof window !== 'undefined' && 'indexedDB' in window;
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

function generateImageId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `img-${crypto.randomUUID()}`;
  }
  return `img-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Save an image File or Blob to IndexedDB and return its `idb://` reference.
 * @param {Blob} blob
 * @returns {Promise<string>}
 */
export async function saveImageBlob(blob) {
  if (!(blob instanceof Blob)) {
    throw new Error('Invalid image data.');
  }

  const db = await openDatabase();
  const id = generateImageId();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    store.put({
      id,
      blob,
      mimeType: blob.type || 'image/jpeg',
      createdAt: Date.now(),
    });

    tx.oncomplete = () => {
      db.close();
      resolve(`${IDB_PREFIX}${id}`);
    };

    tx.onerror = () => {
      db.close();
      const err = tx.error;
      if (err && err.name === 'QuotaExceededError') {
        reject(new Error('Browser storage quota exceeded. Try a smaller image.'));
      } else {
        reject(err || new Error('Failed to save image to IndexedDB.'));
      }
    };
  });
}

/**
 * Retrieve an image Blob by its `idb://` reference.
 * @param {string} ref
 * @returns {Promise<Blob|null>}
 */
export async function getImageBlob(ref) {
  const id = extractIdbId(ref);
  if (!id) return null;

  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(id);

      request.onsuccess = () => {
        resolve(request.result?.blob || null);
      };
      request.onerror = () => {
        reject(request.error || new Error('Failed to read image.'));
      };
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    });
  } catch {
    return null;
  }
}

/**
 * Check whether an `idb://` image exists in IndexedDB.
 * @param {string} ref
 * @returns {Promise<boolean>}
 */
export async function hasImage(ref) {
  const blob = await getImageBlob(ref);
  return blob !== null;
}

/**
 * Delete an image from IndexedDB by its `idb://` reference.
 * @param {string} ref
 * @returns {Promise<void>}
 */
export async function deleteImage(ref) {
  const id = extractIdbId(ref);
  if (!id) return;

  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);

      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error('Failed to delete image.'));
      };
    });
  } catch {
    // Ignore cleanup errors for missing/unavailable storage
  }
}

/**
 * Collect all `idb://` references currently used by a list of trips.
 * @param {Array} trips
 * @returns {Set<string>}
 */
export function collectReferencedImageRefs(trips) {
  const refs = new Set();
  for (const trip of trips || []) {
    if (isIdbImageRef(trip?.coverImage)) {
      refs.add(trip.coverImage);
    }
    if (Array.isArray(trip?.gallery)) {
      for (const item of trip.gallery) {
        if (isIdbImageRef(item)) {
          refs.add(item);
        }
      }
    }
  }
  return refs;
}

/**
 * Delete candidate `idb://` references only if no remaining trip references them.
 * @param {Array<string>} candidateRefs
 * @param {Array} remainingTrips
 */
export async function cleanupUnreferencedImages(candidateRefs, remainingTrips) {
  const stillReferenced = collectReferencedImageRefs(remainingTrips);
  const uniqueCandidates = Array.from(
    new Set((candidateRefs || []).filter(isIdbImageRef))
  );

  await Promise.all(
    uniqueCandidates
      .filter((ref) => !stillReferenced.has(ref))
      .map((ref) => deleteImage(ref))
  );
}
