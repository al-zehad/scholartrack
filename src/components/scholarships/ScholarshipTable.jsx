import { Link } from 'react-router-dom'
import StatusSelect from './StatusSelect.jsx'
import {
  describeDeadline,
  formatDeadline,
  formatRelativeTime,
} from '../../utils/dates.js'
import './ScholarshipTable.css'

/**
 * Readable table of scholarship records.
 *
 * Below the tablet breakpoint the same markup reflows into stacked cards
 * (driven by CSS and the `data-label` attributes), so there is a single,
 * semantic source of truth instead of two parallel layouts.
 *
 * The scholarship name links to the detail view — one explicit, unambiguous
 * target rather than making the whole row clickable. The status cell is a
 * compact picker so progress can be updated without leaving the list (FR-07).
 *
 * @param {object[]} records           Records to display.
 * @param {Function} onStatusChange    (id, status) => void.
 */
export default function ScholarshipTable({ records, onStatusChange }) {
  return (
    <div className="sch-table-wrap">
      <table className="sch-table">
        <caption className="visually-hidden">Tracked scholarships</caption>
        <thead>
          <tr>
            <th scope="col">Scholarship</th>
            <th scope="col">Deadline</th>
            <th scope="col">Status</th>
            <th scope="col">Last updated</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <th scope="row" className="sch-table__name-cell">
                <Link
                  className="sch-table__name"
                  to={`/scholarships/${record.id}`}
                >
                  {record.name}
                </Link>
                <span className="sch-table__institution">
                  {record.institution}
                  {record.country ? ` · ${record.country}` : ''}
                </span>
              </th>
              <td data-label="Deadline" className="sch-table__deadline">
                {record.deadline ? (
                  <span className="sch-table__deadline-value">
                    <span>{formatDeadline(record.deadline)}</span>
                    <span className="sch-table__muted">
                      {describeDeadline(record.deadline)}
                    </span>
                  </span>
                ) : (
                  <span className="sch-table__muted">No deadline</span>
                )}
              </td>
              <td data-label="Status">
                <StatusSelect
                  status={record.status}
                  label={`Status for ${record.name}`}
                  onChange={(event) =>
                    onStatusChange(record.id, event.target.value)
                  }
                />
              </td>
              <td data-label="Last updated" className="sch-table__muted">
                {formatRelativeTime(record.updatedAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
