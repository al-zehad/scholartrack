import { useState } from 'react'
import { DatabaseZap, RotateCcw, TriangleAlert } from 'lucide-react'
import Button from '../common/Button.jsx'
import ConfirmDialog from '../common/ConfirmDialog.jsx'
import Notice from '../common/Notice.jsx'
import { useScholarships } from '../../hooks/useScholarships.js'
import './StorageNotice.css'

/**
 * App-wide notice about the state of browser storage (FR-08, UI/UX §8).
 *
 * Rendered once in the app shell so the same message is visible on every
 * route. It stays silent when storage is healthy, and covers two failures:
 *
 *  - `unavailable` — the browser is blocking local storage, so changes are
 *    only kept for this session;
 *  - `malformed`   — data was found but could not be read. It is never
 *    overwritten automatically; instead the user is offered a reset behind a
 *    confirmation.
 */
export default function StorageNotice() {
  const { storageStatus, resetStorage } = useScholarships()
  const [confirmOpen, setConfirmOpen] = useState(false)

  if (storageStatus === 'ok') return null

  if (storageStatus === 'unavailable') {
    return (
      <div className="storage-notice">
        <Notice
          tone="warning"
          icon={TriangleAlert}
          title="Changes aren't being saved"
        >
          This browser is blocking local storage, so your records are only kept
          while this tab stays open and will be lost when you refresh or close
          it. Turning off private/incognito mode or allowing site data usually
          fixes this.
        </Notice>
      </div>
    )
  }

  // storageStatus === 'malformed'
  return (
    <div className="storage-notice">
      <Notice
        tone="danger"
        icon={DatabaseZap}
        title="Saved data couldn't be read"
        action={
          <Button
            variant="danger"
            size="sm"
            icon={RotateCcw}
            onClick={() => setConfirmOpen(true)}
          >
            Reset stored data
          </Button>
        }
      >
        This browser is holding scholarship data that ScholarTrack can't read,
        and it has been left untouched in case it matters. You can reset it to
        start again from the sample records. Until then, changes you make here
        are not being saved.
      </Notice>

      <ConfirmDialog
        open={confirmOpen}
        tone="danger"
        title="Reset stored data?"
        description="This permanently deletes the unreadable data saved in this browser and reloads the sample records. It cannot be undone."
        confirmLabel="Reset data"
        cancelLabel="Keep it"
        onConfirm={() => {
          setConfirmOpen(false)
          resetStorage()
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
