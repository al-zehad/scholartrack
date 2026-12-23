import Card from '../common/Card.jsx'
import StatusBadge from '../scholarships/StatusBadge.jsx'
import './DashboardList.css'

/**
 * A titled list of scholarship records used by the dashboard (upcoming
 * deadlines and recently updated).
 *
 * Rows are intentionally not clickable yet: the detail view arrives in a later
 * milestone, and the guidance is to avoid ambiguous or dead click targets.
 *
 * @param {string} title
 * @param {string} description
 * @param {Array} records        Records to display.
 * @param {Function} metaFor     record => short right-aligned text (date/time).
 * @param {string} emptyText     Shown when there are no records.
 */
export default function DashboardList({
  title,
  description,
  records,
  metaFor,
  emptyText,
}) {
  return (
    <Card title={title} description={description}>
      {records.length === 0 ? (
        <p className="dash-list__empty">{emptyText}</p>
      ) : (
        <ul className="dash-list">
          {records.map((record) => (
            <li key={record.id} className="dash-list__item">
              <div className="dash-list__main">
                <p className="dash-list__name">{record.name}</p>
                <p className="dash-list__sub">
                  {record.institution}
                  {record.country ? ` · ${record.country}` : ''}
                </p>
              </div>
              <div className="dash-list__meta">
                <StatusBadge status={record.status} />
                <span className="dash-list__when">{metaFor(record)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
