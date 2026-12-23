# Technical Architecture

## 1. Approved baseline

- React
- Vite
- JavaScript (not TypeScript for Version 1)
- React Router if multiple routes materially improve navigation
- Plain CSS, CSS Modules, or a small consistent styling approach
- Lucide React for icons
- `localStorage` for persistence
- Git and GitHub
- Vercel or another static hosting platform for deployment

Do not add a large UI framework or state-management library without explaining why it is needed. Prefer React state and focused custom hooks for this MVP.

## 2. Architecture principles

1. Keep UI components separate from persistence.
2. Keep data shape and status values consistent.
3. Prefer simple, readable code over clever abstractions.
4. Build reusable components where repetition is real.
5. Avoid a monolithic `App.jsx`.
6. Do not add backend-related scaffolding in Version 1.

## 3. Suggested project structure

```text
scholartrack/
├── docs/
├── agent/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── scholarships/
│   ├── features/
│   │   ├── dashboard/
│   │   └── scholarships/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   │   ├── storageService.js
│   │   └── scholarshipService.js
│   ├── utils/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── README.md
├── package.json
└── .gitignore
```

This is guidance, not a requirement to create empty folders. Create folders when files are needed.

## 4. Data access boundary

Components and pages must not call `localStorage` directly.

Suggested responsibilities:
- `storageService.js`: safe low-level read/write/remove and JSON parsing.
- `scholarshipService.js`: list/create/update/delete scholarship operations and validation/business rules.
- A custom hook or feature-level state owner: loads data, calls service methods, and exposes state/actions to UI.

The service interface should be storage-agnostic enough that a future API implementation can replace its internals. Do not create an elaborate repository framework.

## 5. Suggested service contract

```js
listScholarships()
getScholarshipById(id)
createScholarship(input)
updateScholarship(id, updates)
deleteScholarship(id)
```

Choose synchronous or asynchronous methods consistently. If synchronous local storage is used, do not add artificial loading delays.

## 6. Routing

Suggested routes:
- `/` — dashboard
- `/scholarships` — list
- `/scholarships/new` — create
- `/scholarships/:id` — detail
- `/scholarships/:id/edit` — edit

A modal/drawer-based flow is acceptable if it remains accessible and easy to navigate. Do not add routes solely to inflate architecture.

## 7. Data and browser storage

- Use a namespaced key such as `scholartrack.scholarships.v1`.
- Consider a separate key for first-run/demo initialization.
- Store a schema version with the data envelope, e.g. `{ version: 1, records: [...] }`.
- Guard parsing and writes with error handling.
- Never overwrite user data with seed data.
- Include stable unique IDs and ISO date strings.
- Explain that local storage is browser/device-specific and not a backup.

## 8. Future migration boundary

Version 2 may introduce a backend, database, authentication, and cloud synchronization. For now:
- Do not implement API calls.
- Do not include secrets or API keys.
- Do not claim local storage is secure or synchronized.
- Keep service method names and UI dependencies clean so a later API service can be introduced.
- A future migration requires authentication, authorization, server-side validation, database schema, backups, privacy/security review, and data migration planning.

## 9. Dependencies

Before installing a dependency, explain its purpose. Keep the dependency list lean. Avoid adding charting, form, schema, or state libraries unless a concrete requirement justifies them. Native HTML validation and focused custom validation are acceptable for the MVP.
