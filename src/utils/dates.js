/**
 * Date helpers.
 *
 * Deadlines are stored as date-only strings ("YYYY-MM-DD") so a timezone can
 * never shift them by a day. We therefore always build dates from local parts
 * with `new Date(year, month - 1, day)` rather than `new Date("YYYY-MM-DD")`,
 * which JavaScript treats as UTC.
 */

/** Format a Date object as a local "YYYY-MM-DD" string. */
export function toISODate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Today's local date as "YYYY-MM-DD". */
export function todayISO() {
  return toISODate(new Date())
}

/** Parse a "YYYY-MM-DD" string into a Date at local midnight. */
export function fromISODate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Return a new "YYYY-MM-DD" string `days` days after `dateStr`. */
export function addDaysISO(dateStr, days) {
  const date = fromISODate(dateStr)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

/** Whole days from today until `dateStr` (negative if the date has passed). */
export function daysUntil(dateStr) {
  const target = fromISODate(dateStr)
  const today = fromISODate(todayISO())
  return Math.round((target - today) / 86_400_000)
}

/** Human-readable deadline, e.g. "14 Jan 2027". */
export function formatDeadline(dateStr) {
  return fromISODate(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Short phrase describing how far away a deadline is, e.g. "in 5 days",
 * "due today", "3 days overdue".
 */
export function describeDeadline(dateStr) {
  const days = daysUntil(dateStr)
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  if (days < 0) return `${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} overdue`
  return `in ${days} days`
}

/** Relative time from an ISO timestamp, e.g. "6 hours ago", "2 days ago". */
export function formatRelativeTime(isoString) {
  const then = new Date(isoString)
  if (Number.isNaN(then.getTime())) return ''

  const minutes = Math.round((Date.now() - then.getTime()) / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`

  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`

  const days = Math.round(hours / 24)
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`

  const weeks = Math.round(days / 7)
  if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`

  return formatDeadline(toISODate(then))
}
