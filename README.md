# ScholarTrack — Frontend MVP

ScholarTrack is a personal scholarship application tracker. Version 1 is a single-user, frontend-only React application. It helps a student collect scholarship opportunities, organize application work, monitor deadlines, and track outcomes.

## Product boundaries

- No backend, authentication, multi-user support, payment, or external scholarship API in Version 1.
- Persist user-created data in browser `localStorage`.
- Use clearly labelled demo records. Demo records are examples, not verified live scholarship opportunities.
- Keep persistence behind service modules so a future backend can replace local storage without rewriting UI components.

## Start the project

Use Node.js 20.19+ or 22.12+ and npm.

```powershell
npm create vite@latest scholartrack -- --template react
cd scholartrack
npm install
npm run dev
```

If the agent creates the project itself, do not run the initialization command again. Follow the agent's setup instructions.

## Read first

1. `docs/PRD.md`
2. `docs/SRS.md`
3. `docs/UI_UX_SPECIFICATION.md`
4. `docs/TECHNICAL_ARCHITECTURE.md`
5. `docs/DATA_MODEL.md`
6. `docs/USER_STORIES.md`
7. `docs/TESTING_PLAN.md`
8. `docs/DEVELOPMENT_ROADMAP.md`
9. `agent/AGENT_INSTRUCTIONS.md`

## Important development rule

Build incrementally. Complete one milestone, run the app, test it, inspect the changes, and only then commit. Commit history must reflect real work actually completed. Do not manufacture activity, backdate commits, or claim features that do not work.
