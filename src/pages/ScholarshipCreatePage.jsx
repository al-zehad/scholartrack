import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Save } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import Card from '../components/common/Card.jsx'
import Notice from '../components/common/Notice.jsx'
import SelectField from '../components/common/SelectField.jsx'
import TextArea from '../components/common/TextArea.jsx'
import TextField from '../components/common/TextField.jsx'
import { STATUSES } from '../config/statuses.js'
import { useScholarships } from '../hooks/useScholarships.js'
import { LIMITS } from '../utils/scholarshipValidation.js'
import './ScholarshipCreatePage.css'

/**
 * Values start every field empty (except status, which needs a sensible
 * default). Keys match the fields the service validates.
 */
const INITIAL_VALUES = {
  name: '',
  institution: '',
  country: '',
  officialUrl: '',
  deadline: '',
  status: 'Saved',
  fundingDetails: '',
  eligibilityNotes: '',
  requiredDocuments: '',
  nextAction: '',
  notes: '',
}

/**
 * Create route (FR-03): a dedicated form that validates before saving.
 *
 * Validation lives in the service so the rules are shared; this page only
 * renders the returned errors, keeps the entered values on failure, and
 * navigates to the list with a confirmation on success.
 */
export default function ScholarshipCreatePage() {
  const navigate = useNavigate()
  const { addScholarship } = useScholarships()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})

  const errorCount = Object.keys(errors).length

  const updateField = (field) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear a field's error as soon as the user edits it.
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = addScholarship(values)

    if (!result.ok) {
      setErrors(result.errors)
      return
    }

    // Pass the new name so the list can confirm the save.
    navigate('/scholarships', { state: { created: result.record.name } })
  }

  return (
    <form className="sch-create" onSubmit={handleSubmit} noValidate>
      {errorCount > 0 && (
        <Notice tone="danger" icon={AlertCircle} title="Check the highlighted fields">
          {errorCount === 1
            ? 'One field needs your attention before this can be saved.'
            : `${errorCount} fields need your attention before this can be saved.`}
        </Notice>
      )}

      <Card
        title="Scholarship"
        description="The essentials. Name and institution are required."
      >
        <div className="sch-create__grid">
          <TextField
            className="sch-create__full"
            label="Scholarship name"
            required
            value={values.name}
            onChange={updateField('name')}
            error={errors.name}
            maxLength={LIMITS.name}
            placeholder="e.g. Global Undergraduate Award"
            autoComplete="off"
          />
          <TextField
            className="sch-create__full"
            label="Institution or provider"
            required
            value={values.institution}
            onChange={updateField('institution')}
            error={errors.institution}
            maxLength={LIMITS.institution}
            placeholder="e.g. Example University"
            autoComplete="off"
          />
          <TextField
            label="Country or region"
            value={values.country}
            onChange={updateField('country')}
            error={errors.country}
            maxLength={LIMITS.country}
            hint="Optional."
            autoComplete="off"
          />
          <TextField
            type="date"
            label="Deadline"
            value={values.deadline}
            onChange={updateField('deadline')}
            error={errors.deadline}
            hint="Optional."
          />
          <TextField
            className="sch-create__full"
            type="url"
            label="Official link"
            value={values.officialUrl}
            onChange={updateField('officialUrl')}
            error={errors.officialUrl}
            hint="Optional. Must start with http:// or https://."
            placeholder="https://"
            autoComplete="off"
          />
          <SelectField
            label="Status"
            required
            value={values.status}
            onChange={updateField('status')}
            error={errors.status}
            hint="Where this application stands right now."
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </SelectField>
        </div>
      </Card>

      <Card
        title="Funding and eligibility"
        description="Optional. Describe what the scholarship offers and who can apply."
      >
        <div className="sch-create__grid">
          <TextArea
            className="sch-create__full"
            label="Funding details"
            value={values.fundingDetails}
            onChange={updateField('fundingDetails')}
            error={errors.fundingDetails}
            maxLength={LIMITS.fundingDetails}
            rows={3}
            hint="Your own description — not a verified amount."
            placeholder="e.g. Tuition plus a monthly stipend"
          />
          <TextArea
            className="sch-create__full"
            label="Eligibility notes"
            value={values.eligibilityNotes}
            onChange={updateField('eligibilityNotes')}
            error={errors.eligibilityNotes}
            maxLength={LIMITS.eligibilityNotes}
            rows={3}
            placeholder="Who can apply, and any conditions to meet"
          />
          <TextArea
            className="sch-create__full"
            label="Required documents"
            value={values.requiredDocuments}
            onChange={updateField('requiredDocuments')}
            error={errors.requiredDocuments}
            rows={3}
            hint="One item per line."
            placeholder={'Academic transcript\nMotivation letter'}
          />
        </div>
      </Card>

      <Card
        title="Your tracking"
        description="Optional. What you still need to do, and any personal notes."
      >
        <div className="sch-create__grid">
          <TextField
            className="sch-create__full"
            label="Next action"
            value={values.nextAction}
            onChange={updateField('nextAction')}
            error={errors.nextAction}
            maxLength={LIMITS.nextAction}
            placeholder="e.g. Request a reference letter"
            autoComplete="off"
          />
          <TextArea
            className="sch-create__full"
            label="Notes"
            value={values.notes}
            onChange={updateField('notes')}
            error={errors.notes}
            maxLength={LIMITS.notes}
            rows={4}
            placeholder="Anything else worth remembering"
          />
        </div>
      </Card>

      <div className="sch-create__actions">
        <Button type="submit" icon={Save}>
          Save scholarship
        </Button>
        <Button as={Link} to="/scholarships" variant="ghost">
          Cancel
        </Button>
      </div>
    </form>
  )
}
