import './EmptyState.css'

/**
 * Reusable "nothing to show yet" panel.
 *
 * @param {Function} icon        Optional Lucide icon component.
 * @param {string} title         Short headline.
 * @param {string} description   Supporting sentence explaining what happens next.
 * @param {ReactNode} action     Optional call to action (usually a Button or Link).
 */
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <span className="empty-state__icon" aria-hidden="true">
          <Icon size={22} />
        </span>
      )}
      <h2 className="empty-state__title">{title}</h2>
      {description && (
        <p className="empty-state__description">{description}</p>
      )}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  )
}
