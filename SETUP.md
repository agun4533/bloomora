# Bloomora — local database + Android setup

Bloomora stores data locally in the browser using **IndexedDB**. Supabase is not required. Accounts and records stay on the same browser/device. There is no cloud sync between devices in this version.

## Run locally on a computer
1. Extract the project ZIP.
2. Open the folder in VS Code and use Live Server, or run `python -m http.server 8000`.
3. Visit `http://localhost:8000`.
4. Create a local Bloomora account.

Use a local server rather than opening `index.html` by double-clicking.

## Publish on GitHub Pages
1. Create a GitHub repository, for example `bloomora`.
2. Upload `index.html`, `style.css`, `app.js`, `i18n.js`, `money.js`, `extras.js`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-192.png`, and `icon-512.png`.
3. In **Settings → Pages**, publish the `main` branch from the root folder.
4. Open the HTTPS GitHub Pages URL and create a local account.

## Use on Android
1. Open the published HTTPS GitHub Pages address in Chrome.
2. Wait for the page to finish loading once while online.
3. Open Chrome's three-dot menu and choose **Install app** or **Add to Home screen** (wording varies).
4. Launch Bloomora from the home-screen icon.
5. The app shell can open offline after it has been cached. External fonts may still need internet if not cached.

## Important local-data notes
- Data is stored in IndexedDB inside that browser profile.
- Clearing site data/browser storage can erase Bloomora data.
- Private/incognito browsing is not recommended.
- Different browsers, Android profiles, or devices have separate data.
- Local login is a convenience lock, not cloud authentication or strong protection against someone with access to the device/browser.
- Passwords are stored as salted PBKDF2 hashes; do not reuse an important password.
- Backup and restore are in Settings. Cloud sync is not included.

## Included features
Local sign-up/sign-in, subjects, weekly schedule, assignments, grades, income/expense tracking, savings goals, personal notes, responsive layout, and installable PWA shell.
