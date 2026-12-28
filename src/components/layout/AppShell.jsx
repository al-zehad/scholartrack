import { useEffect, useRef, useState } from 'react'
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

  const navToggleRef = useRef(null)
  const sidebarRef = useRef(null)
  const wasNavOpen = useRef(false)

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

  // Keep keyboard focus with the drawer: move it into the drawer when it opens,
  // and hand it back to the toggle when it closes. The first render is skipped
  // so that simply loading the page never steals focus.
  useEffect(() => {
    if (isNavOpen === wasNavOpen.current) return undefined
    wasNavOpen.current = isNavOpen

    // The drawer is revealed by a visibility transition, and effects triggered
    // by a click run before the browser restyles. Focus has to wait for that
    // restyle, otherwise the link is still unfocusable when we reach for it.
    const timer = setTimeout(() => {
      const target = isNavOpen
        ? sidebarRef.current?.querySelector('a')
        : navToggleRef.current
      target?.focus()
    }, 0)

    return () => clearTimeout(timer)
  }, [isNavOpen])

  return (
    <div className="app-shell">
      <a className="skip-link" href={`#${MAIN_ID}`}>
        Skip to content
      </a>

      <Sidebar
        id={NAV_ID}
        isOpen={isNavOpen}
        sidebarRef={sidebarRef}
        onNavigate={() => setIsNavOpen(false)}
        onClose={() => setIsNavOpen(false)}
      />

      <div className="app-shell__body">
        <Header
          onOpenNav={() => setIsNavOpen(true)}
          isNavOpen={isNavOpen}
          navToggleRef={navToggleRef}
        />
        <main className="app-shell__content" id={MAIN_ID}>
          <StorageNotice />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
