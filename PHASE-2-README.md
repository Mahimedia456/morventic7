# Morventic7 Phase 2

## Completed in this phase

- Replaced the previous logo asset with the client-confirmed Option 8 globe MR logo.
- Applied the same Option 8 lockup in the header and footer.
- Rebuilt the browser favicon from the Option 8 MR mark.
- Added an Apple touch icon for mobile home-screen bookmarks.
- Kept the brand name as `Morventic Remarketing` across the page title, logo alt text and metadata.

## Local folder rule

Keep one project root only:

```text
D:\Morventic\Morventic7\
  package.json
  index.html
  src\
  public\
  api\
```

Do not keep duplicate `src`, `public`, `api`, `package.json` or `node_modules` folders directly under `D:\Morventic` alongside the project folder.

## Verification

- `npm run build` passed.
- `npm run check` passed.
- German, English, Chinese and Impressum routes returned HTTP 200 in the local smoke test.
