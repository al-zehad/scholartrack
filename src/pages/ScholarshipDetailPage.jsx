import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Pencil,
  SearchX,
  Trash2,
} from 'lucide-react'
import Button from '../components/common/Button.jsx'
import Card from '../components/common/Card.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import Notice from '../components/common/Notice.jsx'
import SelectField from '../components/common/SelectField.jsx'
import StatusBadge from '../components/scholarships/StatusBadge.jsx'
import StatusProgress from '../components/scholarships/StatusProgress.jsx'
import { STATUSES } from '../config/statuses.js'
import { useScholarships } from '../hooks/useScholarships.js'
import {
  describeDeadline,
  formatDeadline,
  formatRelativeTime,
} from '../utils/dates.js'
import './ScholarshipDetailPage.css'

/** One labelled row inside the details list. */
function Field({ label, children }) {
  return (
    <div className="sch-detail__field">
      <dt className="sch-detail__label">{label}</dt>
      <dd className="sch-detail__value">{children}</dd>
    </div>
  )
}

/** Renders "Not provided" for empty optional text so no field is hidden. */
function orPlaceholder(value) {
  return value?.trim() ? (
    value
  ) : (
    <span className="sch-detail__muted">Not provided</span>
  )
}

/**
 * Detail route (FR-04, FR-07, US-04, US-05): shows every stored field in a
 * readable layout, with edit and delete actions. Status can be changed here,
 * with a progress stepper showing where the application stands. The official
 * link opens in a new tab with safe rel attributes; delete asks for
 * confirmation first.
 */
export default function ScholarshipDetailPage() {
  const { id } = useParams()
  const { records, updateStatus, deleteScholarship } = useScholarships()
  const navigate = useNavigate()
  const location = useLocation()

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [statusError, setStatusError] = useState(null)
  const [flash, setFlash] = useState(() =>
    location.state?.saved
      ? {
          tone: 'success',
          icon: CheckCircle2,
          title: 'Changes saved',
          body: 'This record has been updated.',
        }
      : null,
  )

  useEffect(() => {
    // Clear the one-off history state so a refresh does not repeat the message.
    if (location.state?.saved) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location.state, location.pathname, navigate])

  const record = records.find((item) => item.id === id)

  if (!record) {
    return (
      <EmptyState
        icon={SearchX}
        title="Scholarship not found"
        description="This record does not exist. It may have been deleted, or the link may be wrong."
        action={
          <Button as={Link} to="/scholarships" icon={ArrowLeft}>
            Back to scholarships
          </Button>
        }
      />
    )
  }

  const handleStatusChange = (event) => {
    const next = event.target.value
    const result = updateStatus(id, next)

    if (!result.ok) {
      setStatusError(result.errors?.status ?? 'That status could not be saved.')
      return
    }

    setStatusError(null)
    setFlash({
      tone: 'success',
      icon: CheckCircle2,
      title: 'Status updated',
      body: `“${record.name}” is now ${next}.`,
    })
  }

  const handleDelete = () => {
    const result = deleteScholarship(id)
    setConfirmOpen(false)
    if (result.ok) {
      navigate('/scholarships', { state: { deleted: record.name } })
    }
  }

  const documents = record.requiredDocuments ?? []

  return (
    <div className="sch-detail">
      {flash && (
        <Notice tone={flash.tone} icon={flash.icon} title={flash.title}>
          {flash.body}
        </Notice>
      )}

      <Link className="sch-detail__back" to="/scholarships">
        <ArrowLeft size={16} aria-hidden="true" />
        All scholarships
      </Link>

      <header className="sch-detail__header">
        <div className="sch-detail__heading">
          <h2 className="sch-detail__title">{record.name}</h2>
          <p className="sch-detail__subtitle">
            {record.institution}
            {record.country ? ` · ${record.country}` : ''}
          </p>
          <div className="sch-detail__meta">
            <StatusBadge status={record.status} />
            <span className="sch-detail__deadline">
              <CalendarDays size={16} aria-hidden="true" />
              {record.deadline
                ? `${formatDeadline(record.deadline)} · ${describeDeadline(record.deadline)}`
                : 'No deadline set'}
            </span>
          </div>
        </div>

        <div className="sch-detail__actions">
          {record.officialUrl && (
            <Button
              as="a"
              href={record.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              icon={ExternalLink}
            >
              Official page
            </Button>
          )}
          <Button
            as={Link}
            to={`/scholarships/${record.id}/edit`}
            variant="secondary"
            icon={Pencil}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            icon={Trash2}
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </Button>
        </div>
      </header>

      <Card
        title="Progress"
        titleLevel={3}
        description="Where this application stands, and what comes next."
      >
        <SelectField
          className="sch-detail__status"
          label="Status"
          value={record.status}
          onChange={handleStatusChange}
          error={statusError ?? undefined}
          hint="Saving happens straight away."
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </SelectField>
        <StatusProgress status={record.status} />
      </Card>

      <Card
        title="Funding and eligibility"
        titleLevel={3}
        description="What this scholarship offers and who can apply."
      >
        <dl className="sch-detail__list">
          <Field label="Funding details">
            {orPlaceholder(record.fundingDetails)}
          </Field>
          <Field label="Eligibility notes">
            {orPlaceholder(record.eligibilityNotes)}
          </Field>
          <Field label="Required documents">
            {documents.length === 0 ? (
              <span className="sch-detail__muted">Not provided</span>
            ) : (
              <ul className="sch-detail__documents">
                {documents.map((document) => (
                  <li key={document}>{document}</li>
                ))}
              </ul>
            )}
          </Field>
        </dl>
      </Card>

      <Card
        title="Your tracking"
        titleLevel={3}
        description="What you still need to do, and any personal notes."
      >
        <dl className="sch-detail__list">
          <Field label="Next action">{orPlaceholder(record.nextAction)}</Field>
          <Field label="Notes">{orPlaceholder(record.notes)}</Field>
        </dl>
      </Card>

      <Card title="Record" titleLevel={3}>
        <dl className="sch-detail__list">
          <Field label="Official link">
            {record.officialUrl ? (
              <a
                className="sch-detail__link"
                href={record.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {record.officialUrl}
              </a>
            ) : (
              <span className="sch-detail__muted">Not provided</span>
            )}
          </Field>
          <Field label="Created">
            <span title={new Date(record.createdAt).toLocaleString('en-GB')}>
              {formatRelativeTime(record.createdAt)}
            </span>
          </Field>
          <Field label="Last updated">
            <span title={new Date(record.updatedAt).toLocaleString('en-GB')}>
              {formatRelativeTime(record.updatedAt)}
            </span>
          </Field>
        </dl>
      </Card>

      <ConfirmDialog
        open={confirmOpen}
        tone="danger"
        title="Delete this scholarship?"
        description={`“${record.name}” will be permanently removed from this browser. This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
