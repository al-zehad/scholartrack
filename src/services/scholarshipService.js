import { buildDemoRecords } from '../data/demoScholarships.js'
import { STATUSES } from '../config/statuses.js'
import { validateScholarshipInput } from '../utils/scholarshipValidation.js'

/**
 * Scholarship data access.
 *
 * This is the boundary between the UI and where records live. Components and
 * pages must never read storage directly — they call these functions instead
 * (see docs/TECHNICAL_ARCHITECTURE.md §4).
 *
 * Milestone 04: the store is an in-memory list seeded with clearly-labelled
 * sample records. It resets on refresh.
 * Milestone 09: the internals are replaced with `localStorage` behind this
 * same interface, so no calling code needs to change.
 */
let records = buildDemoRecords()

/** Stable unique id, using the platform generator when it is available. */
function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `sch-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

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

  // Nothing to do — avoid bumping `updatedAt` for a no-op.
  if (existing.status === status) return { ok: true, record: existing }

  const updated = {
    ...existing,
    status,
    updatedAt: new Date().toISOString(),
  }

  records = records.map((record) => (record.id === id ? updated : record))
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
  return { ok: true }
}

/** Remove the sample records, leaving only records the user created. */
export function clearDemoRecords() {
  records = records.filter((record) => !record.isDemo)
}
