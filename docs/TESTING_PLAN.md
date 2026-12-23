# Testing Plan

## 1. Manual smoke test

After each milestone:
1. Start the app with `npm run dev`.
2. Open the app in the browser.
3. Check the browser console for errors.
4. Test the changed flow using realistic inputs.
5. Refresh and verify persisted data where relevant.
6. Resize to desktop, tablet, and mobile widths.

## 2. Functional test cases

| ID | Test | Expected result |
|---|---|---|
| T-01 | Open app with no saved data | Empty state or clearly labelled demo state appears |
| T-02 | Add valid record | Record is saved and visible |
| T-03 | Submit missing required fields | Inline validation appears; no record saved |
| T-04 | Enter malformed URL | URL validation blocks save |
| T-05 | Search by name | Matching records remain visible |
| T-06 | Search by institution | Matching records remain visible |
| T-07 | Filter by status | Only matching records appear |
| T-08 | Sort by deadline | Records are correctly ordered |
| T-09 | Edit existing record | Same record updates; no duplicate |
| T-10 | Cancel delete | Record remains |
| T-11 | Confirm delete | Record is removed |
| T-12 | Refresh browser | Saved records remain |
| T-13 | Use malformed stored JSON | App does not crash or silently overwrite data |
| T-14 | Use at 320px width | No horizontal page overflow |
| T-15 | Keyboard-only navigation | Main actions and forms are operable |
| T-16 | Open external URL | Correct HTTP(S) destination opens safely |

## 3. Responsive review

Check at approximate viewport widths:
- 1440px desktop
- 1024px tablet/compact desktop
- 768px tablet
- 390px mobile
- 320px narrow mobile

## 4. Accessibility review

- Labels are associated with inputs.
- Heading order is logical.
- Focus indicator is visible.
- Interactive controls have accessible names.
- Dialogs are keyboard accessible and manage focus.
- Text/background contrast is sufficient.
- Status is not represented by color alone.
- Reduced-motion preference is respected.

## 5. Before every commit

- `npm run build` passes.
- No obvious console errors.
- Changed feature has been manually tested.
- No unrelated generated files or secrets are staged.
