import { useId } from 'react'
import { STATUSES, getStatusTone } from '../../config/statuses.js'
import './StatusSelect.css'

/**
 * Compact status picker for list rows (FR-07).
 *
 * The current status is always shown as text, tinted with its tone, so the
 * colour is only a reinforcement. A visually-hidden label keeps the control
 * accessible without adding visual clutter to the table.
 *
 * @param {string} status       Current status value.
 * @param {Function} onChange   Receives the change event.
 * @param {string} label        Accessible name for the control.
 */
export default function StatusSelect({ status, onChange, label = 'Status' }) {
  const id = useId()

  return (
    <label className="status-select" htmlFor={id}>
      <span className="visually-hidden">{label}</span>
      <select
        id={id}
        className={`status-select__control status-select__control--${getStatusTone(status)}`}
        value={status}
        onChange={onChange}
      >
        {STATUSES.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}
