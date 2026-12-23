import './Button.css'

/**
 * Reusable button.
 *
 * By default this renders a native <button>. Pass `as={Link}` (or any other
 * component) together with `to`/`href` when the action navigates, so the control
 * stays semantically correct for keyboard and screen-reader users.
 *
 * @param {'primary'|'secondary'|'ghost'|'danger'} variant  Visual style.
 * @param {'sm'|'md'} size                                  Control height.
 * @param {Function} icon          Optional Lucide icon component rendered beside the label.
 * @param {'left'|'right'} iconPosition  Where the icon sits relative to the label.
 * @param {boolean} fullWidth      Stretch to the container width.
 * @param {ElementType} as         Element or component to render (defaults to "button").
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  as: Tag = 'button',
  ...rest
}) {
  const isNativeButton = Tag === 'button'
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...(isNativeButton ? { type } : {})} {...rest}>
      {Icon && iconPosition === 'left' && (
        <Icon className="btn__icon" size={16} aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="btn__icon" size={16} aria-hidden="true" />
      )}
    </Tag>
  )
}
