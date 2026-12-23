/**
 * Scholarship application statuses — the single source of truth.
 * Kept in one place so the dashboard, the list and the forms never drift apart.
 * Values must match docs/DATA_MODEL.md exactly.
 */
export const STATUSES = [
  'Saved',
  'Planning',
  'Preparing',
  'Submitted',
  'Under Review',
  'Interview',
  'Accepted',
  'Rejected',
  'Withdrawn',
]

/**
 * Status groups used for dashboard summary counts.
 * `active`    — work not yet submitted.
 * `submitted` — sent, waiting on a decision.
 * `closed`    — finished; excluded from "upcoming deadlines".
 */
export const STATUS_GROUPS = {
  active: ['Saved', 'Planning', 'Preparing'],
  submitted: ['Submitted', 'Under Review', 'Interview'],
  closed: ['Accepted', 'Rejected', 'Withdrawn'],
}

/**
 * Visual tone for each status. The label is always shown as text too, so
 * colour is never the only signal (see docs/USER_STORIES.md US-05).
 */
const STATUS_TONES = {
  Saved: 'neutral',
  Planning: 'neutral',
  Preparing: 'info',
  Submitted: 'info',
  'Under Review': 'warning',
  Interview: 'warning',
  Accepted: 'success',
  Rejected: 'danger',
  Withdrawn: 'neutral',
}

export function getStatusTone(status) {
  return STATUS_TONES[status] ?? 'neutral'
}

export function isClosedStatus(status) {
  return STATUS_GROUPS.closed.includes(status)
}
