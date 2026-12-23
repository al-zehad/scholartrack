import { GraduationCap, Info, LayoutDashboard } from 'lucide-react'

/**
 * Single source of truth for primary navigation.
 * `end: true` means the link is only active on an exact path match (needed for
 * the "/" index route so it is not highlighted on every page).
 */
export const NAV_ITEMS = [
  {
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
    end: true,
    description: 'A summary of your applications and what needs attention next.',
  },
  {
    label: 'Scholarships',
    path: '/scholarships',
    icon: GraduationCap,
    description: 'Search, filter and sort the scholarships you are tracking.',
  },
  {
    label: 'About',
    path: '/about',
    icon: Info,
    description: 'What ScholarTrack is, and how your data is stored.',
  },
]

/**
 * Routes that are not in the sidebar still need a title in the header.
 */
const EXTRA_PAGE_META = {
  '/scholarships/new': {
    title: 'Add scholarship',
    description: 'Record a new scholarship opportunity.',
  },
}

/** Dynamic routes that need a title but no navigation entry. */
const EDIT_PATTERN = /^\/scholarships\/[^/]+\/edit$/
const DETAIL_PATTERN = /^\/scholarships\/[^/]+$/

/**
 * Resolve the header title and description for the current path.
 * Nav routes reuse their sidebar label so the two never drift apart.
 */
export function getPageMeta(pathname) {
  if (EXTRA_PAGE_META[pathname]) return EXTRA_PAGE_META[pathname]

  if (EDIT_PATTERN.test(pathname)) {
    return {
      title: 'Edit scholarship',
      description: 'Update the details of this record.',
    }
  }

  if (DETAIL_PATTERN.test(pathname)) {
    return {
      title: 'Scholarship details',
      description: 'Everything you have recorded about this opportunity.',
    }
  }

  const navItem = NAV_ITEMS.find((item) =>
    item.end ? pathname === item.path : pathname.startsWith(item.path),
  )

  return navItem
    ? { title: navItem.label, description: navItem.description }
    : {
        title: 'Page not found',
        description: 'The page you requested does not exist.',
      }
}
