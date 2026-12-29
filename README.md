# ScholarTrack

ScholarTrack is a personal scholarship application tracker built with React and Vite. It is a frontend-only MVP for one user, with records stored in the browser's `localStorage`.

**Live demo:** https://al-zehad.github.io/scholartrack/

## Features

- Dashboard with tracked, in-progress, submitted, and upcoming deadline counts
- Search, status filtering, and deadline/name sorting
- Create, view, edit, and delete scholarship records
- Application status updates and progress presentation
- Form validation and clear save/delete feedback
- Browser storage persistence and recovery for malformed or unavailable storage
- Clearly labelled demo records
- Responsive desktop and mobile layouts
- Persistent light and dark themes, respecting system preference on first visit
- Keyboard-friendly navigation and accessible form/dialog patterns

## Tech stack

- React 18
- Vite 6
- React Router 7
- Lucide React
- Vitest 5
- Plain JavaScript and CSS

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173/`.

## Verification

```powershell
npm test
npm run build
npm run preview
```

The unit suite covers validation, search/filter/sort behavior, storage handling, and scholarship CRUD/status operations. The production build is generated in `dist/`.

## Data and privacy

ScholarTrack does not have accounts, a backend, analytics, or cloud synchronization. Records remain in the current browser profile and are not encrypted or backed up by the app.

- Demo records are illustrative and are clearly labelled.
- Clearing browser site data removes saved records.
- Malformed stored data is left untouched and can only be reset with confirmation.
- Private browsing or blocked site storage may prevent persistence.

## Deployment

The app is deployable as a static Vite site. A Vercel configuration is included for React Router paths.

1. Import the repository in Vercel.
2. Use `npm run build` as the build command.
3. Use `dist` as the output directory.
4. Deploy the project.

The build can also be deployed to any static host that serves `index.html` for application routes.

## Screenshots

### Overview — desktop

![ScholarTrack overview](docs/screenshots/overview-desktop.png)

### Scholarships — desktop

![ScholarTrack scholarship list](docs/screenshots/scholarships-desktop.png)

### Create form — mobile

![ScholarTrack create form on mobile](docs/screenshots/create-mobile.png)

### Detail view — mobile

![ScholarTrack detail view on mobile](docs/screenshots/detail-mobile.png)

## Project documentation

- `docs/PRD.md`
- `docs/SRS.md`
- `docs/UI_UX_SPECIFICATION.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/USER_STORIES.md`
- `docs/TESTING_PLAN.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `agent/AGENT_INSTRUCTIONS.md`
