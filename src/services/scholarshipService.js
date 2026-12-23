import { buildDemoRecords } from '../data/demoScholarships.js'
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

/** Remove the sample records, leaving only records the user created. */
export function clearDemoRecords() {
  records = records.filter((record) => !record.isDemo)
}
