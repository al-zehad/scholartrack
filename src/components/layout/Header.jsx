import { Menu, Plus } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { getPageMeta } from '../../config/navigation.js'
import Button from '../common/Button.jsx'
import './Header.css'

/**
 * Persistent top header.
 *
 * @param {Function} onOpenNav  Opens the mobile navigation drawer.
 */
export default function Header({ onOpenNav }) {
  const { pathname } = useLocation()
  const { title, description } = getPageMeta(pathname)

  // Hide the primary action on the create page itself to avoid a redundant control.
  const showAddAction = pathname !== '/scholarships/new'

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__left">
          <button
            type="button"
            className="app-header__nav-toggle"
            onClick={onOpenNav}
            aria-label="Open navigation"
            aria-controls="app-sidebar"
          >
            <Menu size={20} aria-hidden="true" />
          </button>

          <div className="app-header__titles">
            <h1 className="app-header__title">{title}</h1>
            {description && (
              <p className="app-header__description">{description}</p>
            )}
          </div>
        </div>

        {showAddAction && (
          <Button
            as={Link}
            to="/scholarships/new"
            icon={Plus}
            className="app-header__action"
          >
            Add scholarship
          </Button>
        )}
      </div>
    </header>
  )
}
