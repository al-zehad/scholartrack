import { useId } from 'react'
import './Field.css'

/**
 * Labelled multi-line text input for longer notes.
 * Mirrors TextField's labelling and validation behaviour.
 */
export default function TextArea({
  label,
  hint,
  error,
  required = false,
  rows = 4,
  id,
  className = '',
  ...rest
}) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') ||
    undefined

  return (
    <div className={`field ${className}`.trim()}>
      <label className="field__label" htmlFor={fieldId}>
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={fieldId}
        rows={rows}
        className={`field__control${error ? ' field__control--invalid' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        required={required}
        {...rest}
      />
      {hint && (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
