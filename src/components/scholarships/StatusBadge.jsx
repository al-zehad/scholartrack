import { getStatusTone } from '../../config/statuses.js'
import './StatusBadge.css'

/**
 * Status pill. The status is always written as text, and the tone only
 * reinforces it — colour is never the only way the status is communicated.
 */
export default function StatusBadge({ status }) {
  const tone = getStatusTone(status)

  return (
    <span className={`status-badge status-badge--${tone}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {status}
    </span>
  )
}
