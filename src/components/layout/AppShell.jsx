import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'
import StorageNotice from './StorageNotice.jsx'
import './AppShell.css'

const NAV_ID = 'app-sidebar'
const MAIN_ID = 'main-content'

/**
 * Persistent application chrome shared by every route:
 * sidebar navigation, top header and the main content area.
 * The routed page is rendered into the <Outlet />.
 */
export default function AppShell() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile drawer after any navigation.
  useEffect(() => {
    setIsNavOpen(false)
  }, [pathname])

  // Escape closes the drawer, matching standard drawer behaviour.
  useEffect(() => {
    if (!isNavOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsNavOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isNavOpen])

  return (
    <div className="app-shell">
      <a className="skip-link" href={`#${MAIN_ID}`}>
        Skip to content
      </a>

      <Sidebar
        id={NAV_ID}
        isOpen={isNavOpen}
        onNavigate={() => setIsNavOpen(false)}
        onClose={() => setIsNavOpen(false)}
      />

      <div className="app-shell__body">
        <Header onOpenNav={() => setIsNavOpen(true)} />
        <main className="app-shell__content" id={MAIN_ID}>
          <StorageNotice />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
