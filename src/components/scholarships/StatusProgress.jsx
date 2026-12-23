import { Check } from 'lucide-react'
import { STATUS_STAGES, getStatusStage } from '../../config/statuses.js'
import './StatusProgress.css'

/**
 * Progress presentation for one application (FR-07).
 *
 * A step-through of the pipeline from Saved to Interview. Every step is
 * labelled with its own text and completed steps carry a check mark, so the
 * progress never depends on colour alone (NFR-03).
 *
 * Closed statuses (Accepted, Rejected, Withdrawn) are outcomes, not stages, so
 * every step reads as reached and the caption says the application is closed.
 */
export default function StatusProgress({ status }) {
  const { reachedIndex, isOutcome, next } = getStatusStage(status)

  let caption
  if (isOutcome) {
    caption = 'This application is closed — there are no further stages.'
  } else if (next) {
    caption = `Next stage: ${next}.`
  } else {
    caption = 'Final stage — the next step is a decision.'
  }

  return (
    <div className="status-progress-wrap">
      <ol className="status-progress" aria-label="Application progress">
        {STATUS_STAGES.map((stage, index) => {
          const reached = index <= reachedIndex
          const current = !isOutcome && index === reachedIndex
          const className = [
            'status-progress__step',
            reached ? 'is-reached' : '',
            current ? 'is-current' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <li
              key={stage}
              className={className}
              aria-current={current ? 'step' : undefined}
            >
              <span className="status-progress__marker" aria-hidden="true">
                {reached && !current ? <Check size={12} strokeWidth={3} /> : null}
              </span>
              <span className="status-progress__label">{stage}</span>
            </li>
          )
        })}
      </ol>
      <p className="status-progress__caption">{caption}</p>
    </div>
  )
}
