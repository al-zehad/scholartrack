import { FilePlus2 } from 'lucide-react'
import EmptyState from '../components/common/EmptyState.jsx'

/**
 * Create route. The real form (fields, validation, save) is built in a later
 * milestone; this page exists so the header action is never a dead end.
 */
export default function ScholarshipCreatePage() {
  return (
    <EmptyState
      icon={FilePlus2}
      title="The create form is next"
      description="The form for recording a new scholarship — with validation and save feedback — is built in an upcoming milestone. Nothing is stored yet."
    />
  )
}
