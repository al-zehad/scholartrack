import { useEffect, useId, useRef } from 'react'
import Button from './Button.jsx'
import './ConfirmDialog.css'

/**
 * Modal confirmation built on the native <dialog> element, so focus trapping,
 * the backdrop and Escape-to-close are handled by the browser.
 *
 * Used for destructive actions (FR-06): the record is always named, and
 * cancelling leaves everything unchanged. Cancel is placed first and receives
 * initial focus, so a stray Enter does not delete anything.
 *
 * @param {boolean} open        Whether the dialog is shown.
 * @param {string} title        Short heading.
 * @param {string} description  What will happen; name the record here.
 * @param {string} confirmLabel Confirm button text.
 * @param {string} cancelLabel  Cancel button text.
 * @param {'primary'|'danger'} tone  Confirm button styling.
 * @param {Function} onConfirm  Called when the user confirms.
 * @param {Function} onCancel   Called when the user cancels or presses Escape.
 */
export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'primary',
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null)
  const titleId = useId()
  const descriptionId = useId()

  // Keep the native dialog in step with the `open` prop.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  // Escape fires `cancel`; keep React in control by routing it through onCancel.
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    const handleCancel = (event) => {
      event.preventDefault()
      onCancel()
    }

    dialog.addEventListener('cancel', handleCancel)
    return () => dialog.removeEventListener('cancel', handleCancel)
  }, [onCancel])

  return (
    <dialog
      ref={ref}
      className="confirm-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <div className="confirm-dialog__panel">
        <h2 className="confirm-dialog__title" id={titleId}>
          {title}
        </h2>
        <p className="confirm-dialog__text" id={descriptionId}>
          {description}
        </p>
        <div className="confirm-dialog__actions">
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={tone} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  )
}
