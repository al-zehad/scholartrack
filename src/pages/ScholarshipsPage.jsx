import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, GraduationCap, Info, Plus, SearchX } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import Notice from '../components/common/Notice.jsx'
import ScholarshipFilters from '../components/scholarships/ScholarshipFilters.jsx'
import ScholarshipTable from '../components/scholarships/ScholarshipTable.jsx'
import { useScholarships } from '../hooks/useScholarships.js'
import { DEFAULT_QUERY, applyQuery } from '../utils/scholarshipQuery.js'
import './ScholarshipsPage.css'

/**
 * Scholarship list route: search, filter, sort and browse records.
 *
 * Two empty states are handled deliberately and look different:
 *  - no records at all  → invite the user to add their first scholarship;
 *  - no search matches  → offer to reset the filters (US-03).
 */
export default function ScholarshipsPage() {
  const { records, clearSamples } = useScholarships()
  const [query, setQuery] = useState(DEFAULT_QUERY)

  const location = useLocation()
  const navigate = useNavigate()

  // Confirmation shown after the create form redirects here with a new name.
  const [savedName, setSavedName] = useState(location.state?.created ?? null)

  useEffect(() => {
    // Clear the one-off history state so a refresh does not repeat the message.
    if (location.state?.created) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.state, location.pathname, navigate])

  const results = useMemo(() => applyQuery(records, query), [records, query])

  const updateQuery = (patch) => setQuery((prev) => ({ ...prev, ...patch }))
  const resetQuery = () => setQuery(DEFAULT_QUERY)

  // Empty workspace: nothing to search or filter yet.
  if (records.length === 0) {
    return (
      <EmptyState
        icon={GraduationCap}
        title="No scholarships yet"
        description="Add your first opportunity and it will appear here, ready to search and filter."
        action={
          <Button as={Link} to="/scholarships/new" icon={Plus}>
            Add scholarship
          </Button>
        }
      />
    )
  }

  const hasSamples = records.some((record) => record.isDemo)

  return (
    <div className="scholarships">
      {savedName && (
        <Notice tone="success" icon={CheckCircle2} title="Scholarship saved">
          “{savedName}” was added to your list.
        </Notice>
      )}

      {hasSamples && (
        <Notice
          tone="info"
          icon={Info}
          title="Sample records"
          action={
            <Button variant="secondary" size="sm" onClick={clearSamples}>
              Clear sample records
            </Button>
          }
        >
          Some records here are examples, so you can try the search and filters.
          They are not real scholarships.
        </Notice>
      )}

      <ScholarshipFilters
        query={query}
        onChange={updateQuery}
        onReset={resetQuery}
        resultCount={results.length}
        totalCount={records.length}
      />

      {results.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No matching scholarships"
          description="No records match your search or filters. Try a different term, or reset the filters."
          action={
            <Button variant="secondary" onClick={resetQuery}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <ScholarshipTable records={results} />
      )}
    </div>
  )
}
