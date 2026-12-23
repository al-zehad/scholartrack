import { STATUSES } from '../config/statuses.js'

/**
 * Form validation rules for creating and editing scholarships.
 *
 * This module is deliberately pure — no React, no storage — so the same rules
 * can be reused by the service layer and unit-tested on their own later.
 * The rules follow docs/SRS.md §3 and docs/DATA_MODEL.md.
 */

/** Practical maximum lengths, kept in one place so the UI can reference them. */
export const LIMITS = {
  name: 120,
  institution: 120,
  country: 80,
  fundingDetails: 500,
  eligibilityNotes: 2000,
  nextAction: 200,
  notes: 2000,
}

/** True only for a real `YYYY-MM-DD` calendar date (rejects e.g. 2026-02-30). */
export function isValidISODate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

/** True only for an absolute URL using the http: or https: scheme. */
export function isHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

const trimmed = (value) => (typeof value === 'string' ? value.trim() : '')

/** Accept either a list of items or a newline-separated string. */
function toDocumentList(value) {
  const items = Array.isArray(value) ? value : trimmed(value).split('\n')
  return items.map(trimmed).filter(Boolean)
}

/**
 * Validate and normalise a create/edit form submission.
 *
 * @returns {{ valid: boolean, errors: Record<string,string>, value: object }}
 *   `errors` is keyed by field name; `value` is the cleaned record fields ready
 *   to store (deadline becomes `null` when left blank).
 */
export function validateScholarshipInput(input = {}) {
  const errors = {}

  const name = trimmed(input.name)
  if (!name) errors.name = 'Enter the scholarship or award name.'
  else if (name.length > LIMITS.name)
    errors.name = `Keep the name to ${LIMITS.name} characters or fewer.`

  const institution = trimmed(input.institution)
  if (!institution) errors.institution = 'Enter the university or provider.'
  else if (institution.length > LIMITS.institution)
    errors.institution = `Keep the institution to ${LIMITS.institution} characters or fewer.`

  const country = trimmed(input.country)
  if (country.length > LIMITS.country)
    errors.country = `Keep the country to ${LIMITS.country} characters or fewer.`

  const officialUrl = trimmed(input.officialUrl)
  if (officialUrl && !isHttpUrl(officialUrl))
    errors.officialUrl = 'Enter a full web address starting with http:// or https://.'

  const deadline = trimmed(input.deadline)
  if (deadline && !isValidISODate(deadline))
    errors.deadline = 'Enter a valid date, or leave it blank.'

  const status = trimmed(input.status)
  if (!status) errors.status = 'Choose a status.'
  else if (!STATUSES.includes(status))
    errors.status = 'Choose one of the listed statuses.'

  const fundingDetails = trimmed(input.fundingDetails)
  if (fundingDetails.length > LIMITS.fundingDetails)
    errors.fundingDetails = `Keep funding details to ${LIMITS.fundingDetails} characters or fewer.`

  const eligibilityNotes = trimmed(input.eligibilityNotes)
  if (eligibilityNotes.length > LIMITS.eligibilityNotes)
    errors.eligibilityNotes = `Keep eligibility notes to ${LIMITS.eligibilityNotes} characters or fewer.`

  const nextAction = trimmed(input.nextAction)
  if (nextAction.length > LIMITS.nextAction)
    errors.nextAction = `Keep the next action to ${LIMITS.nextAction} characters or fewer.`

  const notes = trimmed(input.notes)
  if (notes.length > LIMITS.notes)
    errors.notes = `Keep notes to ${LIMITS.notes} characters or fewer.`

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    value: {
      name,
      institution,
      country,
      officialUrl,
      deadline: deadline || null,
      status,
      fundingDetails,
      eligibilityNotes,
      requiredDocuments: toDocumentList(input.requiredDocuments),
      nextAction,
      notes,
    },
  }
}
