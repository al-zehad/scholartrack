import './Notice.css'

/**
 * Inline message banner for contextual information — for example the
 * "sample records" notice or a future storage warning.
 *
 * @param {'info'|'warning'|'success'|'danger'} tone
 * @param {Function} icon    Optional Lucide icon component.
 * @param {string} title     Optional short heading.
 * @param {ReactNode} action Optional control aligned to the right.
 */
export default function Notice({
  tone = 'info',
  icon: Icon,
  title,
  action,
  children,
}) {
  return (
    <div className={`notice notice--${tone}`} role="status">
      {Icon && (
        <span className="notice__icon" aria-hidden="true">
          <Icon size={18} />
        </span>
      )}
      <div className="notice__body">
        {title && <p className="notice__title">{title}</p>}
        {children && <div className="notice__text">{children}</div>}
      </div>
      {action && <div className="notice__action">{action}</div>}
    </div>
  )
}
