import { useId } from 'react'
import './Field.css'

/**
 * Labelled single-line text input with optional hint and validation message.
 * The label is always visible and is programmatically linked to the input.
 *
 * @param {string} label   Visible field label.
 * @param {string} hint    Optional helper text shown under the control.
 * @param {string} error   Optional validation message; also marks the field invalid.
 */
export default function TextField({
  label,
  hint,
  error,
  required = false,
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
      <input
        id={fieldId}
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
