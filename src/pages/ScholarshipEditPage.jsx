import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ScholarshipForm from '../components/scholarships/ScholarshipForm.jsx'
import { useScholarships } from '../hooks/useScholarships.js'

/** Convert a stored record into the string values the form works with. */
function toFormValues(record) {
  return {
    name: record.name ?? '',
    institution: record.institution ?? '',
    country: record.country ?? '',
    officialUrl: record.officialUrl ?? '',
    deadline: record.deadline ?? '',
    status: record.status ?? 'Saved',
    fundingDetails: record.fundingDetails ?? '',
    eligibilityNotes: record.eligibilityNotes ?? '',
    requiredDocuments: (record.requiredDocuments ?? []).join('\n'),
    nextAction: record.nextAction ?? '',
    notes: record.notes ?? '',
  }
}

/**
 * Edit route (FR-05, US-06): the same form as create, pre-filled with the
 * existing values. Saving updates the same record and returns to its detail
 * page with a confirmation.
 */
export default function ScholarshipEditPage() {
  const { id } = useParams()
  const { records, updateScholarship } = useScholarships()
  const navigate = useNavigate()

  const record = records.find((item) => item.id === id)

  if (!record) {
    return (
      <EmptyState
        icon={SearchX}
        title="Scholarship not found"
        description="This record does not exist, so there is nothing to edit."
        action={
          <Button as={Link} to="/scholarships" icon={ArrowLeft}>
            Back to scholarships
          </Button>
        }
      />
    )
  }

  const handleSubmit = (values) => {
    const result = updateScholarship(id, values)
    if (result.ok) {
      navigate(`/scholarships/${id}`, { state: { saved: true } })
    }
    return result
  }

  return (
    <ScholarshipForm
      initialValues={toFormValues(record)}
      submitLabel="Save changes"
      onSubmit={handleSubmit}
      cancelTo={`/scholarships/${id}`}
    />
  )
}
