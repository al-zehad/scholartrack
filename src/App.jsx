import { Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import ScholarshipCreatePage from './pages/ScholarshipCreatePage.jsx'
import ScholarshipDetailPage from './pages/ScholarshipDetailPage.jsx'
import ScholarshipEditPage from './pages/ScholarshipEditPage.jsx'
import ScholarshipsPage from './pages/ScholarshipsPage.jsx'

/**
 * Route table.
 *
 * AppShell is a layout route: it renders the persistent sidebar and header
 * once, and each child route renders into its <Outlet />. Every page therefore
 * shares the same chrome without repeating it.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="scholarships" element={<ScholarshipsPage />} />
        <Route path="scholarships/new" element={<ScholarshipCreatePage />} />
        <Route path="scholarships/:id" element={<ScholarshipDetailPage />} />
        <Route path="scholarships/:id/edit" element={<ScholarshipEditPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
