import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Save } from 'lucide-react'
import Button from '../common/Button.jsx'
import Card from '../common/Card.jsx'
import Notice from '../common/Notice.jsx'
import SelectField from '../common/SelectField.jsx'
import TextArea from '../common/TextArea.jsx'
import TextField from '../common/TextField.jsx'
import { STATUSES } from '../../config/statuses.js'
import { LIMITS } from '../../utils/scholarshipValidation.js'
import './ScholarshipForm.css'

/** Blank field values for a new record (status needs a sensible default). */
export const EMPTY_SCHOLARSHIP_FORM = {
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
 * The scholarship fields, shared by the create and edit routes so their
 * validation and layout stay identical (US-06).
 *
 * The form owns the entered values and the error messages. Saving is delegated
 * to `onSubmit`, which returns the service result; when saving fails the
 * returned errors are rendered and the values are kept.
 *
 * @param {object} initialValues  Field values to start from.
 * @param {string} submitLabel    Text on the primary button.
 * @param {Function} onSubmit     (values) => service result ({ ok, errors? }).
 * @param {string} cancelTo       Route the cancel link returns to.
 */
export default function ScholarshipForm({
  initialValues,
  submitLabel,
  onSubmit,
  cancelTo,
}) {
  const [values, setValues] = useState(initialValues)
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
    const result = onSubmit(values)
    if (!result.ok) setErrors(result.errors ?? {})
  }

  return (
    <form className="sch-form" onSubmit={handleSubmit} noValidate>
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
        <div className="sch-form__grid">
          <TextField
            className="sch-form__full"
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
            className="sch-form__full"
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
            className="sch-form__full"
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
        <div className="sch-form__grid">
          <TextArea
            className="sch-form__full"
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
            className="sch-form__full"
            label="Eligibility notes"
            value={values.eligibilityNotes}
            onChange={updateField('eligibilityNotes')}
            error={errors.eligibilityNotes}
            maxLength={LIMITS.eligibilityNotes}
            rows={3}
            placeholder="Who can apply, and any conditions to meet"
          />
          <TextArea
            className="sch-form__full"
            label="Required documents"
            value={values.requiredDocuments}
            onChange={updateField('requiredDocuments')}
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
        <div className="sch-form__grid">
          <TextField
            className="sch-form__full"
            label="Next action"
            value={values.nextAction}
            onChange={updateField('nextAction')}
            error={errors.nextAction}
            maxLength={LIMITS.nextAction}
            placeholder="e.g. Request a reference letter"
            autoComplete="off"
          />
          <TextArea
            className="sch-form__full"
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

      <div className="sch-form__actions">
        <Button type="submit" icon={Save}>
          {submitLabel}
        </Button>
        <Button as={Link} to={cancelTo} variant="ghost">
          Cancel
        </Button>
      </div>
    </form>
  )
}
