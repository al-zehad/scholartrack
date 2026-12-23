# User Stories and Acceptance Criteria

## US-01 — View my workspace
As a student, I want an overview of my tracked scholarships so that I can understand my workload.

**Acceptance criteria**
- Dashboard shows total records and meaningful status counts.
- Upcoming deadlines are ordered chronologically.
- Empty workspace offers a clear Add Scholarship action.
- Demo records, if present, are visibly identified as samples.

## US-02 — Add a scholarship
As a student, I want to save an opportunity so that I do not lose its details.

**Acceptance criteria**
- Name and institution are required.
- Invalid URL/date input is rejected with a clear message.
- A valid record appears in the list and dashboard.
- Data survives a page refresh.

## US-03 — Find an opportunity
As a student, I want to search and filter my records so that I can find a particular application quickly.

**Acceptance criteria**
- Search matches scholarship name and institution.
- Status filter works.
- Deadline sorting works.
- Reset clears search and filters.
- No-results state differs from the empty-workspace state.

## US-04 — Review details
As a student, I want to view a complete record so that I can check its requirements and next action.

**Acceptance criteria**
- Detail view displays all available fields.
- External link opens safely in a new tab/window with appropriate security attributes.
- Edit and delete actions are available.

## US-05 — Update progress
As a student, I want to change an application's status so that my tracker reflects reality.

**Acceptance criteria**
- Only defined statuses can be saved.
- Status changes persist after refresh.
- Status is communicated with text as well as color.

## US-06 — Edit a record
As a student, I want to correct or update information without creating a duplicate.

**Acceptance criteria**
- Form is prefilled.
- Save updates the same record ID.
- Updated timestamp changes.
- Validation rules are consistent with create.

## US-07 — Delete a record safely
As a student, I want to remove a record I no longer need.

**Acceptance criteria**
- Confirmation names the record.
- Cancel makes no change.
- Confirm removes it from list and dashboard.
- UI updates immediately after successful deletion.

## US-08 — Use on mobile
As a student, I want to manage applications on my phone.

**Acceptance criteria**
- Navigation is usable at mobile widths.
- No horizontal page overflow at 320px.
- Forms and buttons remain readable and touch-friendly.
- List view adapts to a narrow screen.
