import { addDaysISO, todayISO } from '../utils/dates.js'

/**
 * Sample records used to demonstrate the dashboard before the create flow and
 * persistence exist (Milestone 04).
 *
 * These are NOT real scholarships. Every value is illustrative, every record
 * carries `isDemo: true`, and the interface shows a visible "sample records"
 * notice. Deadlines are computed relative to today so the dashboard stays
 * meaningful whenever it is opened.
 *
 * The real, user-created records arrive with the create form (M06) and
 * localStorage persistence (M09).
 */
export function buildDemoRecords() {
  const today = todayISO()
  const now = Date.now()
  const hoursAgo = (hours) => new Date(now - hours * 3_600_000).toISOString()

  return [
    {
      id: 'demo-global-undergraduate',
      name: 'Example Global Undergraduate Award',
      institution: 'Example University',
      country: 'Example country',
      officialUrl: 'https://example.edu/scholarships',
      deadline: addDaysISO(today, 21),
      status: 'Preparing',
      fundingDetails: 'Illustrative detail — confirm amounts on the official page.',
      eligibilityNotes: 'Illustrative notes only. Verify eligibility with the official source.',
      requiredDocuments: ['Academic transcript', 'Motivation letter'],
      nextAction: 'Check language requirements',
      notes: '',
      createdAt: hoursAgo(240),
      updatedAt: hoursAgo(6),
      isDemo: true,
    },
    {
      id: 'demo-community-scholarship',
      name: 'Example Community Scholarship',
      institution: 'Example College',
      country: 'Example country',
      officialUrl: 'https://example.edu/community',
      deadline: addDaysISO(today, 9),
      status: 'Submitted',
      fundingDetails: 'Illustrative detail.',
      eligibilityNotes: 'Illustrative notes only.',
      requiredDocuments: ['Academic transcript'],
      nextAction: 'Wait for acknowledgement email',
      notes: '',
      createdAt: hoursAgo(300),
      updatedAt: hoursAgo(20),
      isDemo: true,
    },
    {
      id: 'demo-arts-scholarship',
      name: 'Example Arts Scholarship',
      institution: 'Example Academy',
      country: 'Example country',
      officialUrl: 'https://example.edu/arts',
      deadline: addDaysISO(today, 14),
      status: 'Interview',
      fundingDetails: 'Illustrative detail.',
      eligibilityNotes: 'Illustrative notes only.',
      requiredDocuments: ['Portfolio', 'Reference letter'],
      nextAction: 'Prepare portfolio for the interview',
      notes: '',
      createdAt: hoursAgo(400),
      updatedAt: hoursAgo(30),
      isDemo: true,
    },
    {
      id: 'demo-stem-merit-grant',
      name: 'Example STEM Merit Grant',
      institution: 'Example Institute of Technology',
      country: 'Example country',
      officialUrl: 'https://example.edu/stem-grant',
      deadline: addDaysISO(today, 45),
      status: 'Saved',
      fundingDetails: 'Illustrative detail.',
      eligibilityNotes: 'Illustrative notes only.',
      requiredDocuments: [],
      nextAction: 'Review the eligibility criteria',
      notes: '',
      createdAt: hoursAgo(200),
      updatedAt: hoursAgo(48),
      isDemo: true,
    },
    {
      id: 'demo-leadership-award',
      name: 'Example Leadership Award',
      institution: 'Example University',
      country: 'Example country',
      officialUrl: 'https://example.edu/leadership',
      deadline: addDaysISO(today, 60),
      status: 'Under Review',
      fundingDetails: 'Illustrative detail.',
      eligibilityNotes: 'Illustrative notes only.',
      requiredDocuments: ['Academic transcript', 'Reference letter'],
      nextAction: 'Prepare for a possible interview',
      notes: '',
      createdAt: hoursAgo(500),
      updatedAt: hoursAgo(72),
      isDemo: true,
    },
    {
      id: 'demo-foundation-bursary',
      name: 'Example Foundation Bursary',
      institution: 'Example Foundation',
      country: 'Example country',
      officialUrl: 'https://example.edu/bursary',
      deadline: addDaysISO(today, -10),
      status: 'Rejected',
      fundingDetails: 'Illustrative detail.',
      eligibilityNotes: 'Illustrative notes only.',
      requiredDocuments: [],
      nextAction: 'Note the feedback for the next cycle',
      notes: '',
      createdAt: hoursAgo(600),
      updatedAt: hoursAgo(120),
      isDemo: true,
    },
  ]
}
