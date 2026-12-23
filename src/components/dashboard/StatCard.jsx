import './StatCard.css'

/**
 * A single summary figure for the dashboard.
 *
 * @param {string} label   What is being counted, e.g. "Total tracked".
 * @param {number} value   The figure itself.
 * @param {string} hint    Optional short explanation under the label.
 * @param {Function} icon  Optional Lucide icon component.
 * @param {'default'|'primary'|'warning'} tone
 */
export default function StatCard({ label, value, hint, icon: Icon, tone = 'default' }) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <header className="stat-card__head">
        {Icon && (
          <span className="stat-card__icon" aria-hidden="true">
            <Icon size={16} />
          </span>
        )}
        <span className="stat-card__label">{label}</span>
      </header>
      <p className="stat-card__value">{value}</p>
      {hint && <p className="stat-card__hint">{hint}</p>}
    </article>
  )
}
