# UI/UX Specification

## 1. Design direction

The coding agent is both the UI/UX designer and frontend implementer. The user will not provide a Figma file or finished mockup. Create the visual design independently from this specification.

**Product feel:** a modern, premium, minimal productivity SaaS workspace for students. It should feel calm, organized, focused, and trustworthy — not like a university administration portal or generic template dashboard.

**Reference qualities (not copies):**
- Linear: disciplined spacing and information hierarchy.
- Notion: clarity and low-friction organization.
- Stripe: polished details and consistent components.
- Vercel: restrained typography and minimal visual noise.

The agent has creative freedom over composition and component details, but must preserve the product requirements and visual principles below.

## 2. Visual system

Suggested starting tokens; the agent may make small, reasoned refinements while maintaining a coherent system.

| Token | Value |
|---|---|
| Primary | `#4F46E5` |
| App background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Main text | `#0F172A` |
| Secondary text | `#64748B` |
| Border | `#E2E8F0` |
| Success | `#16A34A` |
| Warning | `#D97706` |
| Danger | `#DC2626` |

- Typography: Inter or Geist Sans, with a consistent fallback stack.
- Use a deliberate type scale and comfortable line height.
- Use a consistent spacing scale (e.g. 4/8/12/16/24/32).
- Use consistent border radii and subtle elevation; avoid heavy shadows.
- Use Lucide React icons consistently. Do not use emoji as navigation icons.
- Use gradients sparingly, if at all.

## 3. Information architecture

Primary navigation:
1. Overview
2. Scholarships
3. Settings / About (only if there is meaningful content; do not create an empty page)

Primary actions:
- Add scholarship
- Search scholarships
- Filter by status
- Open a scholarship
- Update status

## 4. Desktop layout

- Persistent left sidebar with product wordmark, primary navigation, and a restrained footer area.
- Top header with current page title, optional breadcrumb/context, and a prominent Add Scholarship action.
- Main content area with generous whitespace and a clear maximum content width.
- Dashboard should prioritize useful information over decorative charts.
- Use a compact, readable table for scholarship records at wide widths.
- Keep action placement and alignment consistent.

## 5. Dashboard composition

Suggested hierarchy:
1. Welcome/context heading and short helper text.
2. Summary cards: total scholarships, in progress, submitted, upcoming deadlines.
3. Upcoming deadlines list with date, scholarship name, and status.
4. Recently updated records.
5. A useful call to action when the workspace is empty.

Avoid charts unless they reveal information that is genuinely useful. Do not fill the dashboard with meaningless metrics.

## 6. Scholarship list

- Page title and concise description.
- Search field and filters grouped together.
- Table columns should prioritize scholarship/institution, deadline, status, and last updated.
- Row click or explicit action opens details; avoid ambiguous click targets.
- On mobile, use readable stacked cards or a carefully designed compact layout rather than forcing a wide table.
- Include active filter chips or clear filter state when useful.

## 7. Forms and detail view

- Group related fields logically.
- Use visible labels, concise helper text, clear required markers, and inline validation.
- Keep forms visually calm and avoid a wall of fields.
- Detail view should make scholarship name, institution, status, deadline, and official link easy to scan.
- Put secondary notes/funding information below primary information.
- Destructive actions must be visually distinct and require confirmation.

## 8. States

Design and implement:
- First-run / empty workspace.
- Empty search/filter result.
- Form validation errors.
- Save success feedback.
- Delete confirmation.
- Storage read/write failure.
- Demo data notice.
- Loading state only where a real asynchronous operation exists; do not fake loading spinners for synchronous local operations.

## 9. Responsive behavior

- Desktop: full sidebar and content layout.
- Tablet: compact/collapsible navigation and adjusted grid.
- Mobile: top bar or drawer navigation, single-column content, full-width forms, touch-friendly controls.
- No horizontal overflow at 320px.
- Keep primary action easy to find.

## 10. Motion and interaction

- Use subtle transitions for hover, focus, and disclosure only.
- Respect reduced-motion preferences.
- Avoid animated counters, parallax, flashy page transitions, and decorative motion.

## 11. Explicit anti-patterns

Do not produce:
- Generic AI-generated dashboard with random charts.
- Excessive gradients, glassmorphism, neon colors, or huge hero sections.
- Inconsistent card radii, spacing, icon styles, or button treatments.
- Overcrowded tables or tiny text.
- Fake data presented as real scholarship listings.
- Non-functional buttons, dead navigation, or placeholder pages.
- A desktop-only interface.
