/**
 * Pure helpers for searching, filtering and sorting scholarship records.
 *
 * Keeping this logic out of the page component makes it easy to reason about
 * (and to unit-test later) — it takes an array and returns a new array, with no
 * React or storage involved.
 */

export const SORT_OPTIONS = [
  { value: 'updated-desc', label: 'Recently updated' },
  { value: 'deadline-asc', label: 'Deadline: soonest first' },
  { value: 'deadline-desc', label: 'Deadline: latest first' },
  { value: 'name-asc', label: 'Name (A–Z)' },
]

export const DEFAULT_QUERY = {
  search: '',
  status: 'all',
  sort: 'updated-desc',
}

/** True when search or status is narrowing the list (sorting is not a filter). */
export function isQueryActive(query) {
  return query.search.trim() !== '' || query.status !== 'all'
}

/** True when the query differs from the default in any way. */
export function isQueryDirty(query) {
  return (
    isQueryActive(query) ||
    query.sort !== DEFAULT_QUERY.sort
  )
}

/**
 * Deadline comparison. Records without a deadline always sort to the bottom,
 * whichever direction is chosen (mirrors FR-01's "exclude records without a
 * deadline from ordering").
 */
function compareDeadline(a, b, direction) {
  if (!a.deadline && !b.deadline) return 0
  if (!a.deadline) return 1
  if (!b.deadline) return -1
  return direction * a.deadline.localeCompare(b.deadline)
}

function sortRecords(records, sort) {
  const copy = [...records]

  switch (sort) {
    case 'deadline-asc':
      return copy.sort((a, b) => compareDeadline(a, b, 1))
    case 'deadline-desc':
      return copy.sort((a, b) => compareDeadline(a, b, -1))
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    case 'updated-desc':
    default:
      return copy.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  }
}

/** Apply search + status filter + sort, returning a new array. */
export function applyQuery(records, query) {
  const term = query.search.trim().toLowerCase()

  let result = records

  if (term) {
    result = result.filter(
      (record) =>
        record.name.toLowerCase().includes(term) ||
        (record.institution ?? '').toLowerCase().includes(term),
    )
  }

  if (query.status !== 'all') {
    result = result.filter((record) => record.status === query.status)
  }

  return sortRecords(result, query.sort)
}
