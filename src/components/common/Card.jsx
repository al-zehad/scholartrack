import './Card.css'

/**
 * Surface container used to group related content.
 *
 * @param {string} title        Optional card heading.
 * @param {string} description  Optional short description under the heading.
 * @param {ReactNode} actions   Optional controls aligned to the right of the header.
 * @param {string} as           Element/component to render as (defaults to "section").
 */
export default function Card({
  title,
  description,
  actions,
  as: Tag = 'section',
  className = '',
  children,
  ...rest
}) {
  const hasHeader = Boolean(title || description || actions)

  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {hasHeader && (
        <header className="card__header">
          <div className="card__heading">
            {title && <h3 className="card__title">{title}</h3>}
            {description && <p className="card__description">{description}</p>}
          </div>
          {actions && <div className="card__actions">{actions}</div>}
        </header>
      )}
      <div className="card__body">{children}</div>
    </Tag>
  )
}
