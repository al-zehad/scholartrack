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

/**
 * The ordered stages an application moves through before a final decision.
 * The closed statuses are outcomes rather than stages, so they are not listed
 * here (see STATUS_GROUPS.closed).
 */
export const STATUS_STAGES = [
  'Saved',
  'Planning',
  'Preparing',
  'Submitted',
  'Under Review',
  'Interview',
]

/**
 * Describe how far along the pipeline a status is, so the progress indicator
 * and its "what comes next" line share one source of truth.
 *
 * @returns {{ reachedIndex: number, isOutcome: boolean, next: string|null }}
 *   `reachedIndex` is the last stage that has been reached (-1 when unknown).
 *   A closed status appears to have reached every stage and has no next step.
 */
export function getStatusStage(status) {
  const index = STATUS_STAGES.indexOf(status)

  if (index !== -1) {
    return {
      reachedIndex: index,
      isOutcome: false,
      next: STATUS_STAGES[index + 1] ?? null,
    }
  }

  return {
    reachedIndex: STATUS_STAGES.length - 1,
    isOutcome: true,
    next: null,
  }
}
