import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'

/**
 * Catch-all route. Rendered inside the shell so navigation stays available.
 */
export default function NotFoundPage() {
  return (
    <EmptyState
      icon={Compass}
      title="We couldn't find that page"
      description="The address may be mistyped, or the page may not exist yet."
      action={
        <Button as={Link} to="/" variant="secondary">
          Back to overview
        </Button>
      }
    />
  )
}
