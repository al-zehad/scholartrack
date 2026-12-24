import { buildDemoRecords } from '../data/demoScholarships.js'
import { STATUSES } from '../config/statuses.js'
import {
  isValidISODate,
  validateScholarshipInput,
} from '../utils/scholarshipValidation.js'
import {
  STORAGE_KEYS,
  readJSON,
  removeKey,
  writeJSON,
} from './storageService.js'

/**
 * Scholarship data access.
 *
 * This is the boundary between the UI and where records live. Components and
 * pages must never read storage directly — they call these functions instead
 * (docs/TECHNICAL_ARCHITECTURE.md §4).
 *
 * Records are persisted in the browser's local storage behind this same
 * interface (M09), so no calling code needed to change. The module keeps an
 * in-memory copy as the single source of truth and writes it back after every
 * change.
 *
 * The public shape is unchanged; `subscribe`/`getSnapshot` are added so React
 * components can observe changes through `useSyncExternalStore`.
 */

/** Envelope version stored alongside the records (docs/DATA_MODEL.md §4). */
const SCHEMA_VERSION = 1

// ---- In-memory state -------------------------------------------------------

let records = []

/** How the last load or write went: 'ok' | 'unavailable' | 'malformed'. */
let storageStatus = 'ok'

/**
 * A snapshot with a stable identity between changes, so React's
 * `useSyncExternalStore` only re-renders when something actually changed.
 */
let snapshot = { records, storageStatus }

/** Observers registered through `subscribe`. */
const listeners = new Set()

/** Publish the current state to every observer. */
function sync() {
  snapshot = { records, storageStatus }
  for (const listener of listeners) listener()
}

/**
 * Subscribe to record and storage-status changes.
 * @returns {() => void} an unsubscribe function.
 */
export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** The current snapshot, for `useSyncExternalStore`. */
export function getSnapshot() {
  return snapshot
}

// ---- Storage ---------------------------------------------------------------

/** Stable unique id, using the platform generator when it is available. */
function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `sch-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/**
 * Write the current records to storage.
 *
 * A failure here never throws: the records stay available in memory for this
 * session, and the storage status is set to 'unavailable' so the UI can warn
 * that changes are not being saved.
 */
function persist() {
  const result = writeJSON(STORAGE_KEYS.scholarships, {
    version: SCHEMA_VERSION,
    records,
  })
  if (!result.ok) storageStatus = 'unavailable'
  return result.ok
}

/**
 * Coerce one stored record into the shape the app expects.
 *
 * The app assumes every record has an id, a name, an institution, a known
 * status and timestamps, so those are required. Everything else is optional and
 * is filled with a safe default rather than trusted blindly.
 *
 * @returns {object|null} the cleaned record, or null when it is unusable.
 */
function normalizeRecord(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null

  const id = typeof raw.id === 'string' ? raw.id.trim() : ''
  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const institution =
    typeof raw.institution === 'string' ? raw.institution.trim() : ''
  const status = STATUSES.includes(raw.status) ? raw.status : ''
  const createdAt = typeof raw.createdAt === 'string' ? raw.createdAt : ''
  const updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : ''

  if (!id || !name || !institution || !status || !createdAt || !updatedAt) {
    return null
  }

  const text = (value) => (typeof value === 'string' ? value : '')

  return {
    id,
    name,
    institution,
    country: text(raw.country),
    officialUrl: text(raw.officialUrl),
    deadline: typeof raw.deadline === 'string' && isValidISODate(raw.deadline)
      ? raw.deadline
      : null,
    status,
    fundingDetails: text(raw.fundingDetails),
    eligibilityNotes: text(raw.eligibilityNotes),
    requiredDocuments: Array.isArray(raw.requiredDocuments)
      ? raw.requiredDocuments.filter((item) => typeof item === 'string')
      : [],
    nextAction: text(raw.nextAction),
    notes: text(raw.notes),
    createdAt,
    updatedAt,
    isDemo: raw.isDemo === true,
  }
}

/**
 * Validate the stored envelope and each record.
 *
 * All-or-nothing on purpose: if even one record is unusable the whole payload
 * is treated as unreadable, so the user's data is never silently dropped.
 *
 * @returns {object[]|null} the cleaned records, or null when unusable.
 */
function parseEnvelope(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  if (value.version !== SCHEMA_VERSION) return null
  if (!Array.isArray(value.records)) return null

  const cleaned = value.records.map(normalizeRecord)
  if (cleaned.some((record) => record === null)) return null

  return cleaned
}

/**
 * Load records once, when the module first runs.
 *
 * - no key yet        → first run: seed the sample records and save them;
 * - valid payload     → use the stored records;
 * - unreadable data   → leave it untouched and surface a recovery state;
 * - storage unusable  → run in memory for this session only.
 */
function load() {
  const result = readJSON(STORAGE_KEYS.scholarships)

  if (result.ok) {
    const parsed = parseEnvelope(result.value)
    if (parsed) {
      records = parsed
      storageStatus = 'ok'
    } else {
      // Present but unreadable: never silently overwrite the user's data.
      records = []
      storageStatus = 'malformed'
    }
    return
  }

  if (result.reason === 'missing') {
    records = buildDemoRecords()
    storageStatus = 'ok'
    persist()
    return
  }

  if (result.reason === 'malformed') {
    // Stored text that is not even valid JSON: leave it untouched.
    records = []
    storageStatus = 'malformed'
    return
  }

  // 'unavailable' or any other read failure: in-memory only.
  records = buildDemoRecords()
  storageStatus = 'unavailable'
}

load()
snapshot = { records, storageStatus }

// ---- Public operations -----------------------------------------------------

/**
 * All records, newest first by last update.
 * Returns a copy so callers cannot mutate the store by accident.
 */
export function listScholarships() {
  return [...records].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  )
}

/** A single record by id, or null when it does not exist. */
export function getScholarshipById(id) {
  return records.find((record) => record.id === id) ?? null
}

/**
 * Create a record from raw form values.
 *
 * Runs the shared validation rules first so the store never receives invalid
 * data. Validation happens here (not in the UI) so every caller gets the same
 * rules.
 *
 * @returns {{ ok: true, record: object } | { ok: false, errors: Record<string,string> }}
 */
export function createScholarship(input) {
  const { valid, errors, value } = validateScholarshipInput(input)
  if (!valid) return { ok: false, errors }

  const now = new Date().toISOString()
  const record = {
    id: createId(),
    ...value,
    createdAt: now,
    updatedAt: now,
    isDemo: false,
  }

  records = [record, ...records]
  persist()
  sync()
  return { ok: true, record }
}

/**
 * Update an existing record's fields.
 *
 * Uses the same validation as create so the rules cannot drift. The record's
 * `id`, `createdAt` and `isDemo` are preserved and only `updatedAt` moves, so
 * editing never creates a duplicate (FR-05).
 *
 * @returns {{ ok: true, record: object }
 *   | { ok: false, errors: Record<string,string> }
 *   | { ok: false, notFound: true }}
 */
export function updateScholarship(id, input) {
  const existing = getScholarshipById(id)
  if (!existing) return { ok: false, notFound: true }

  const { valid, errors, value } = validateScholarshipInput(input)
  if (!valid) return { ok: false, errors }

  const updated = {
    ...existing,
    ...value,
    updatedAt: new Date().toISOString(),
  }

  records = records.map((record) => (record.id === id ? updated : record))
  persist()
  sync()
  return { ok: true, record: updated }
}

/**
 * Change only a record's status (FR-07).
 *
 * Kept separate from `updateScholarship` so a status change never re-validates
 * or rewrites the other fields. The value is checked against the defined status
 * list here, so only valid statuses can ever be stored (US-05).
 *
 * @returns {{ ok: true, record: object }
 *   | { ok: false, errors: { status: string } }
 *   | { ok: false, notFound: true }}
 */
export function setScholarshipStatus(id, status) {
  const existing = getScholarshipById(id)
  if (!existing) return { ok: false, notFound: true }

  if (!STATUSES.includes(status)) {
    return { ok: false, errors: { status: 'Choose one of the listed statuses.' } }
  }

  // Nothing to do — avoid bumping `updatedAt` and re-writing storage.
  if (existing.status === status) return { ok: true, record: existing }

  const updated = {
    ...existing,
    status,
    updatedAt: new Date().toISOString(),
  }

  records = records.map((record) => (record.id === id ? updated : record))
  persist()
  sync()
  return { ok: true, record: updated }
}

/**
 * Remove a record by id.
 * @returns {{ ok: true } | { ok: false, notFound: true }}
 */
export function deleteScholarship(id) {
  if (!records.some((record) => record.id === id)) {
    return { ok: false, notFound: true }
  }
  records = records.filter((record) => record.id !== id)
  persist()
  sync()
  return { ok: true }
}

/** Remove the sample records, leaving only records the user created. */
export function clearDemoRecords() {
  records = records.filter((record) => !record.isDemo)
  persist()
  sync()
}

/**
 * Discard unreadable stored data and start again from a clean first run
 * (FR-08). Only ever called behind a confirmation in the UI, because the
 * unreadable data is deleted permanently.
 *
 * @returns {{ ok: true }}
 */
export function resetStorage() {
  removeKey(STORAGE_KEYS.scholarships)
  records = buildDemoRecords()
  storageStatus = 'ok'
  persist()
  sync()
  return { ok: true }
}
