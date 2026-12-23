# Development Roadmap

Build one milestone at a time. These are work packages, not a requirement to finish a milestone every calendar day. Do not commit incomplete or untested work merely to create a daily activity pattern.

| Milestone | Scope | Suggested commit |
|---|---|---|
| 01 | Project foundation, Vite, React, structure, README, Git | `chore: initialize ScholarTrack project` |
| 02 | Design tokens, typography, buttons, inputs, cards | `style: establish application design system` |
| 03 | App shell, sidebar/navigation, header, responsive layout | `feat: build dashboard application layout` |
| 04 | Dashboard summary, upcoming deadlines, recent records | `feat: implement dashboard overview` |
| 05 | Scholarship listing, search, filters, sorting | `feat: add scholarship listing and filters` |
| 06 | Create form and validation | `feat: implement scholarship creation form` |
| 07 | Detail, edit, delete confirmation | `feat: add scholarship management actions` |
| 08 | Status updates and progress presentation | `feat: implement application status tracking` |
| 09 | Storage service, persistence, recovery handling | `feat: persist scholarship data locally` |
| 10 | Responsive refinement and accessibility | `style: improve responsive layouts` |
| 11 | Testing, bug fixes, edge cases | `test: improve application reliability` |
| 12 | Documentation, screenshots, deployment, final review | `docs: finalize project documentation` |

## Recommended Git workflow

For a small milestone on `main`:

```powershell
git status
git add .
git commit -m "feat: add scholarship listing and filters"
git push origin main
```

For a larger isolated feature:

```powershell
git switch -c feature/scholarship-management
# make and test the changes
git status
git add .
git commit -m "feat: add scholarship management actions"
git push -u origin feature/scholarship-management
```

Use commit messages that accurately describe the work actually completed. Never backdate commits, manufacture activity, or split one finished change into misleading commits.
