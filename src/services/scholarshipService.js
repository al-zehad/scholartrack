import { buildDemoRecords } from '../data/demoScholarships.js'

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

/**
 * All records, newest first by last update.
 * Returns a copy so callers cannot mutate the store by accident.
 */
export function listScholarships() {
  return [...records].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  )
}

/** Remove the sample records, leaving only records the user created. */
export function clearDemoRecords() {
  records = records.filter((record) => !record.isDemo)
}
