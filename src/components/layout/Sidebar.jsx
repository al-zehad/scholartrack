import { GraduationCap } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../../config/navigation.js'
import './Sidebar.css'

/**
 * Primary navigation.
 *
 * @param {string} id        Element id so the header toggle can reference it.
 * @param {boolean} isOpen   Drawer state (only meaningful below 900px).
 * @param {Function} onNavigate  Called when a link is followed, to close the drawer.
 * @param {Function} onClose     Called when the backdrop is clicked.
 * @param {object} sidebarRef    Ref to the <aside>, so focus can be moved into
 *                               the drawer when it opens.
 */
export default function Sidebar({ id, isOpen, onNavigate, onClose, sidebarRef }) {
  return (
    <>
      <div
        className={`app-sidebar-backdrop${isOpen ? ' is-visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id={id}
        ref={sidebarRef}
        className={`app-sidebar${isOpen ? ' is-open' : ''}`}
      >
        <Link
          to="/"
          onClick={onNavigate}
          className="app-sidebar__brand"
          aria-label="ScholarTrack — go to overview"
        >
          <span className="app-sidebar__mark" aria-hidden="true">
            <GraduationCap size={18} />
          </span>
          <span className="app-sidebar__wordmark">ScholarTrack</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="app-sidebar__list">
            {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={end}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `app-sidebar__link${isActive ? ' is-active' : ''}`
                  }
                >
                  <Icon className="app-sidebar__icon" size={18} aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="app-sidebar__footer">
          <p className="app-sidebar__note">Saved in this browser only.</p>
          <p className="app-sidebar__version">Version 0.1.0</p>
        </div>
      </aside>
    </>
  )
}
