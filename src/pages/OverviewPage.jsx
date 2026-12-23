import { LayoutDashboard } from 'lucide-react'
import EmptyState from '../components/common/EmptyState.jsx'

/**
 * Dashboard route. Milestone 03 only establishes the shell, so this page is a
 * clearly-labelled placeholder that is replaced by the real dashboard next.
 */
export default function OverviewPage() {
  return (
    <EmptyState
      icon={LayoutDashboard}
      title="Dashboard content is next"
      description="This milestone establishes the application shell — sidebar, header and responsive layout. Summary cards, upcoming deadlines and recently updated records are built in the next milestone."
    />
  )
}
