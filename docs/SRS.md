# Software Requirements Specification (SRS)

**System:** ScholarTrack Frontend MVP

## 1. System overview

A client-side React application for a single user. The browser is the execution environment and `localStorage` is the initial persistence mechanism. No network service is required for core functionality.

## 2. Functional requirements

### FR-01 Dashboard
- Display total tracked scholarships.
- Display counts grouped by application status.
- Display upcoming deadlines ordered from soonest to latest.
- Display recently updated scholarships.
- Exclude records without a deadline from deadline ordering.
- Clearly handle a brand-new account with no records.

### FR-02 Scholarship listing
- Display saved records in a readable table on wide screens and an appropriate card/list layout on small screens.
- Search at minimum by scholarship name and institution.
- Filter by status.
- Provide a deadline-based sort, including nearest first and farthest first.
- Provide a clear way to reset active filters.
- Show a useful no-results state distinct from the no-records state.

### FR-03 Create scholarship
- Provide a dedicated create form or clearly presented modal/drawer.
- Validate required fields before saving.
- On success, save the record, show confirmation, and navigate to a sensible destination.
- Preserve entered values if validation fails.

### FR-04 View details
- Show all stored fields in a readable detail page/panel.
- Provide clear edit and delete actions.
- Render the official URL as a safe external link when present.

### FR-05 Edit scholarship
- Pre-populate the form with existing values.
- Save changes without creating a duplicate record.
- Update the record's `updatedAt` timestamp.

### FR-06 Delete scholarship
- Require a confirmation step.
- Identify the record being deleted in the confirmation.
- Cancel must leave the record unchanged.

### FR-07 Status tracking
Use the following statuses consistently:
- `Saved`
- `Planning`
- `Preparing`
- `Submitted`
- `Under Review`
- `Interview`
- `Accepted`
- `Rejected`
- `Withdrawn`

The user can change a record's status from its detail view and, where appropriate, from the list. Status labels must be human-readable and visually distinguishable without relying on color alone.

### FR-08 Persistence
- Save changes to `localStorage`.
- Load saved records when the app starts.
- Handle absent, malformed, or inaccessible local storage without crashing.
- Do not silently overwrite malformed data. Show a recoverable error and offer a safe reset path only with confirmation.
- Seed demo records only on first run when no user data key exists. Never re-seed over existing user data.

### FR-09 Demo data
- Include a small set of plausible illustrative records to demonstrate the interface.
- Clearly mark these as sample/demo records in the UI or onboarding.
- Do not invent claims that these are open, funded, verified, or currently accepting applications.
- Provide a way to start with an empty workspace or remove demo records.

### FR-10 Responsive behavior
- Support desktop, tablet, and mobile widths.
- No horizontal page overflow at 320 CSS pixels.
- Navigation remains usable on mobile.
- Forms and actions remain accessible by touch and keyboard.

### FR-11 Optional export/import (P1)
- Export the user's records as JSON.
- Validate imported JSON shape and version before changing stored data.
- Ask for confirmation before replacing or merging existing records.
- Never execute imported content.

## 3. Data validation

- Scholarship name: required, trimmed, sensible maximum length (e.g. 120 characters).
- Institution/provider: required, trimmed, sensible maximum length (e.g. 120 characters).
- Country: optional or required according to final form design; if included, trim and limit length.
- Deadline: optional valid date; do not accept impossible dates.
- Official URL: optional; if supplied, validate URL format and allow only `http:` or `https:`.
- Status: must be one of the defined status values.
- Notes: optional, with a practical maximum length (e.g. 2,000 characters).
- Amount/funding details: free-text descriptive field; do not calculate or imply verified funding coverage.

## 4. Non-functional requirements

### NFR-01 Performance
- Initial interface should feel responsive on a typical modern laptop and mid-range phone.
- Avoid unnecessary dependencies and expensive re-renders.
- Do not add elaborate animations.

### NFR-02 Reliability
- Invalid user input must not corrupt stored data.
- Data parsing and storage operations must be guarded.
- Core flows must work without internet after the app has loaded.

### NFR-03 Accessibility
- Use semantic landmarks and headings.
- Every form control has a visible label.
- All actions are keyboard accessible.
- Focus indicators are visible.
- Dialogs manage focus appropriately.
- Use accessible names for icon-only controls.
- Do not communicate status only through color.

### NFR-04 Maintainability
- Keep components reasonably small and cohesive.
- Separate pages, reusable components, feature logic, and services.
- Avoid putting all app logic in `App.jsx`.
- Avoid premature abstractions and unnecessary design patterns.

### NFR-05 Privacy
- Records are stored locally in the current browser profile.
- Explain that clearing browser site data may remove records.
- Do not transmit personal records to any server.
- Do not collect analytics or embed trackers.

## 5. Constraints and assumptions

- One user, one browser profile.
- Local storage is not encrypted and is not a backup.
- Cross-device synchronization is unavailable.
- User may manually enter inaccurate scholarship details; the app does not verify them.
- Future backend work will require a deliberate migration and security design.
