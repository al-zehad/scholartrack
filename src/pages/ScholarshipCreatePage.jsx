import { useNavigate } from 'react-router-dom'
import ScholarshipForm, {
  EMPTY_SCHOLARSHIP_FORM,
} from '../components/scholarships/ScholarshipForm.jsx'
import { useScholarships } from '../hooks/useScholarships.js'

/**
 * Create route (FR-03): renders the shared form and, on success, redirects to
 * the list with a confirmation. Validation lives in the service, so this page
 * only has to react to the result.
 */
export default function ScholarshipCreatePage() {
  const navigate = useNavigate()
  const { addScholarship } = useScholarships()

  const handleSubmit = (values) => {
    const result = addScholarship(values)
    if (result.ok) {
      navigate('/scholarships', { state: { created: result.record.name } })
    }
    return result
  }

  return (
    <ScholarshipForm
      initialValues={EMPTY_SCHOLARSHIP_FORM}
      submitLabel="Save scholarship"
      onSubmit={handleSubmit}
      cancelTo="/scholarships"
    />
  )
}
