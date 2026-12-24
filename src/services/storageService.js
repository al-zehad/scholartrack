/**
 * Safe, low-level access to the browser's local storage.
 *
 * This is the only module in the app that touches `localStorage`. Every call
 * is wrapped in try/catch because storage can fail at runtime — private or
 * incognito mode, blocked site data, or a full quota — and none of those may
 * be allowed to crash the app (docs/TECHNICAL_ARCHITECTURE.md §4, FR-08).
 *
 * Keys are namespaced and versioned so ScholarTrack never collides with other
 * apps on the same origin and a future format change can be migrated.
 */

/** Namespaced storage keys. */
export const STORAGE_KEYS = {
  scholarships: 'scholartrack.scholarships.v1',
}

/** True only when local storage exists and can actually be written to. */
export function isStorageAvailable() {
  try {
    const store = window.localStorage
    const probe = '__scholartrack_probe__'
    store.setItem(probe, '1')
    store.removeItem(probe)
    return true
  } catch {
    return false
  }
}

/**
 * Read the raw string stored under `key`.
 *
 * @returns {{ ok: true, value: string|null } | { ok: false }}
 *   `value` is null when nothing is stored; `ok: false` means storage could
 *   not be read at all.
 */
export function readRaw(key) {
  try {
    return { ok: true, value: window.localStorage.getItem(key) }
  } catch {
    return { ok: false }
  }
}

/** Write a raw string under `key`. @returns {{ ok: boolean }} */
export function writeRaw(key, value) {
  try {
    window.localStorage.setItem(key, value)
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

/** Remove `key`. @returns {{ ok: boolean }} */
export function removeKey(key) {
  try {
    window.localStorage.removeItem(key)
    return { ok: true }
  } catch {
    return { ok: false }
  }
}

/**
 * Read and JSON-parse the value stored under `key`.
 *
 * Returns a reason instead of throwing so callers can react differently to
 * "nothing saved yet" and "saved data is unreadable".
 *
 * @returns {{ ok: true, value: unknown }
 *   | { ok: false, reason: 'unavailable' | 'missing' | 'malformed' }}
 */
export function readJSON(key) {
  const raw = readRaw(key)
  if (!raw.ok) return { ok: false, reason: 'unavailable' }
  if (raw.value === null) return { ok: false, reason: 'missing' }

  try {
    return { ok: true, value: JSON.parse(raw.value) }
  } catch {
    return { ok: false, reason: 'malformed' }
  }
}

/**
 * JSON-serialise `value` and store it under `key`.
 *
 * @returns {{ ok: true } | { ok: false, reason: 'unavailable' | 'serialize' }}
 */
export function writeJSON(key, value) {
  let serialised
  try {
    serialised = JSON.stringify(value)
  } catch {
    return { ok: false, reason: 'serialize' }
  }

  return writeRaw(key, serialised).ok
    ? { ok: true }
    : { ok: false, reason: 'unavailable' }
}
