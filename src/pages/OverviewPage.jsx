import { Link } from 'react-router-dom'
import {
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Info,
  LayoutDashboard,
  Plus,
  Timer,
} from 'lucide-react'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import Notice from '../components/common/Notice.jsx'
import DashboardList from '../components/dashboard/DashboardList.jsx'
import StatCard from '../components/dashboard/StatCard.jsx'
import { STATUS_GROUPS, isClosedStatus } from '../config/statuses.js'
import { useScholarships } from '../hooks/useScholarships.js'
import {
  daysUntil,
  describeDeadline,
  formatDeadline,
  formatRelativeTime,
} from '../utils/dates.js'
import './OverviewPage.css'

const LIST_LIMIT = 5

/**
 * Dashboard route.
 *
 * Shows an overview of the user's scholarship records: summary counts,
 * upcoming deadlines and recently updated records. Data is loaded through the
 * useScholarships hook, which in turn calls the scholarship service — the UI
 * never touches storage directly.
 */
export default function OverviewPage() {
  const { records, clearSamples } = useScholarships()

  if (records.length === 0) {
    return (
      <EmptyState
        icon={LayoutDashboard}
        title="No scholarships yet"
        description="Add your first opportunity to start tracking deadlines, status and next actions in one place."
        action={
          <Button as={Link} to="/scholarships/new" icon={Plus}>
            Add scholarship
          </Button>
        }
      />
    )
  }

  const hasSamples = records.some((record) => record.isDemo)

  const inProgress = records.filter((record) =>
    STATUS_GROUPS.active.includes(record.status),
  ).length

  const submitted = records.filter((record) =>
    STATUS_GROUPS.submitted.includes(record.status),
  ).length

  // Upcoming = has a future deadline and is not in a closed status.
  const upcoming = records
    .filter(
      (record) =>
        record.deadline &&
        !isClosedStatus(record.status) &&
        daysUntil(record.deadline) >= 0,
    )
    .sort((a, b) => a.deadline.localeCompare(b.deadline))

  // listScholarships() returns records already sorted by last update.
  const recent = records.slice(0, LIST_LIMIT)

  return (
    <div className="dashboard">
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
          Some records below are examples, shown so you can see how the
          dashboard works. They are not real scholarships.
        </Notice>
      )}

      <p className="dashboard__lead">
        You are tracking {records.length}{' '}
        {records.length === 1 ? 'opportunity' : 'opportunities'}
        {upcoming.length > 0 &&
          `, with ${upcoming.length} upcoming ${
            upcoming.length === 1 ? 'deadline' : 'deadlines'
          }.`}
      </p>

      <div className="dashboard__stats">
        <StatCard
          label="Total tracked"
          value={records.length}
          icon={GraduationCap}
          hint="All records in your workspace"
        />
        <StatCard
          label="In progress"
          value={inProgress}
          icon={Timer}
          tone="primary"
          hint="Saved, planning or preparing"
        />
        <StatCard
          label="Submitted"
          value={submitted}
          icon={CheckCircle2}
          hint="Submitted, in review or interview"
        />
        <StatCard
          label="Upcoming deadlines"
          value={upcoming.length}
          icon={CalendarClock}
          tone="warning"
          hint="Open records due from today"
        />
      </div>

      <div className="dashboard__columns">
        <DashboardList
          title="Upcoming deadlines"
          description="Soonest first."
          records={upcoming.slice(0, LIST_LIMIT)}
          emptyText="No upcoming deadlines. Records that are closed, have no deadline, or are already past are not shown here."
          metaFor={(record) =>
            `${describeDeadline(record.deadline)} · ${formatDeadline(record.deadline)}`
          }
        />
        <DashboardList
          title="Recently updated"
          description="Your latest changes."
          records={recent}
          emptyText="Nothing has been updated yet."
          metaFor={(record) => `Updated ${formatRelativeTime(record.updatedAt)}`}
        />
      </div>
    </div>
  )
}
