import StatusBadge from './StatusBadge.jsx'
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
 * Rows are not interactive yet: the detail view arrives in a later milestone,
 * and the guidance is to avoid ambiguous or dead click targets.
 */
export default function ScholarshipTable({ records }) {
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
                <span className="sch-table__name">{record.name}</span>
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
                <StatusBadge status={record.status} />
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
