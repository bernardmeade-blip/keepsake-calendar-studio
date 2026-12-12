# Keepsake · Calendar Studio

An offline-first, single-file web app for creating print-ready monthly photo collages for family calendars.

## Using the App

- **Online (GitHub Pages):** Open https://bernardmeade-blip.github.io/keepsake-calendar-studio/ in any desktop or mobile browser.
- **Offline single file:** Open `Keepsake-Calendar-Studio-v1.4.html` directly in any modern browser.

No installation, account, or server upload is required—all photos stay on your device.

## Project Structure

- `index.html` — GitHub Pages entry point (identical copy of the latest single-file build).
- `Keepsake-Calendar-Studio-v1.4.html` — Distributable single-file app (safe to email, AirDrop, or share directly).
- `src/index.html` — HTML structure and dialogs.
- `src/styles.css` — Responsive stylesheet.
- `src/app.js` — Application logic (layouts, editing, print DPI checks, auto-save, JPEG & JSON export).
- `src/samples/` — Sample preview photos embedded at build time.
- `build.mjs` — Zero-dependency Node script that bundles `src/` into the single-file HTML output.
- `Earlier releases/` — Archived previous versions.

## Building After Editing `src/`

Requires Node.js (no `npm install` needed):

```bash
node build.mjs
```

This regenerates `Keepsake-Calendar-Studio-v1.4.html` from `src/`.
