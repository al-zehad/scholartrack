import { X } from 'lucide-react'
import Button from '../common/Button.jsx'
import SelectField from '../common/SelectField.jsx'
import TextField from '../common/TextField.jsx'
import { STATUSES } from '../../config/statuses.js'
import {
  DEFAULT_QUERY,
  SORT_OPTIONS,
  isQueryActive,
  isQueryDirty,
} from '../../utils/scholarshipQuery.js'
import './ScholarshipFilters.css'

/**
 * Search, status filter and sort controls for the scholarship list.
 *
 * The controls are grouped together, with active filters shown as removable
 * chips underneath so the current view is always obvious.
 *
 * @param {object} query        { search, status, sort }
 * @param {Function} onChange   Called with a partial query to merge.
 * @param {Function} onReset    Resets the query to its defaults.
 * @param {number} resultCount  Records matching the current query.
 * @param {number} totalCount   Records in total.
 */
export default function ScholarshipFilters({
  query,
  onChange,
  onReset,
  resultCount,
  totalCount,
}) {
  const filtersActive = isQueryActive(query)
  const dirty = isQueryDirty(query)

  return (
    <section className="filters" aria-label="Search and filters">
      <div className="filters__controls">
        <TextField
          className="filters__search"
          label="Search"
          type="search"
          value={query.search}
          placeholder="Search by name or institution"
          onChange={(event) => onChange({ search: event.target.value })}
        />

        <SelectField
          className="filters__control"
          label="Status"
          value={query.status}
          onChange={(event) => onChange({ status: event.target.value })}
        >
          <option value="all">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </SelectField>

        <SelectField
          className="filters__control"
          label="Sort by"
          value={query.sort}
          onChange={(event) => onChange({ sort: event.target.value })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </SelectField>
      </div>

      <div className="filters__footer">
        <p className="filters__count" aria-live="polite">
          Showing {resultCount} of {totalCount}{' '}
          {totalCount === 1 ? 'record' : 'records'}
        </p>

        {filtersActive && (
          <ul className="filters__chips">
            {query.search.trim() && (
              <li className="filter-chip">
                <span className="filter-chip__label">
                  Search: “{query.search.trim()}”
                </span>
                <button
                  type="button"
                  className="filter-chip__remove"
                  aria-label="Remove search filter"
                  onClick={() => onChange({ search: DEFAULT_QUERY.search })}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </li>
            )}
            {query.status !== 'all' && (
              <li className="filter-chip">
                <span className="filter-chip__label">
                  Status: {query.status}
                </span>
                <button
                  type="button"
                  className="filter-chip__remove"
                  aria-label="Remove status filter"
                  onClick={() => onChange({ status: DEFAULT_QUERY.status })}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </li>
            )}
          </ul>
        )}

        {dirty && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Reset
          </Button>
        )}
      </div>
    </section>
  )
}
