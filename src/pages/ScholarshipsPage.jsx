import { GraduationCap } from 'lucide-react'
import EmptyState from '../components/common/EmptyState.jsx'

/**
 * Scholarship list route. Search, filters and the record table arrive in the
 * next milestone; nothing is fabricated here in the meantime.
 */
export default function ScholarshipsPage() {
  return (
    <EmptyState
      icon={GraduationCap}
      title="The scholarship list is next"
      description="Search, status filters and the records table are built in an upcoming milestone. This view is intentionally empty until real data handling exists — no example records are shown yet."
    />
  )
}
