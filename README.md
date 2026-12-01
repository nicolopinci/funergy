# Funergy web quiz

A static HTML, CSS and JavaScript adaptation of the supplied Funergy single-player apps. No backend, API calls, framework, installation, or build step is needed.

## Run
Open `dist/index.html` directly in a modern browser, or upload the contents of `dist/` to any static web host. In the portable ZIP, `index.html` is at the top level. Keep all files and the assets folder together. Question data is bundled as a classic JavaScript file so local `file://` use does not depend on fetch or a server.

## Play
Choose English, Italian, German, or Greek. The interface and question pool both change language. Choose all difficulties or levels 1–3, and a round of 10, 20, or all available questions. Questions and answer order are shuffled; each question ID occurs at most once in a round. A short pool produces a shorter round. Click either answer (or use 1/2). Answers lock after a single submission. The correct answer is always identified and shown explicitly, including after a mistake; explanations and safely rendered source links are displayed when available. Finish a round to see results and retry only missed questions. Switching language during play starts a fresh round in that language, retaining the difficulty and round-length settings.

Preferences are stored in localStorage when available. Scores and answers stay in memory for the current page; they are not sent to any service. Storage being unavailable does not prevent play. This is the single-player adaptation. QR/card scanning is supported; object recognition from the AR app remains outside its scope.

## QR scanning
Choose **Scan a QR code** on the home or results screen. Grant camera access and hold the entire QR code in view. The rear camera is preferred when available. Each successful scan opens one random question using the selected language and difficulty. It is a one-question round, independent of the normal round-length setting. The correct answer and explanation are shown as usual, and the results screen lets you scan another card.

This matches the original Cordova app’s behavior: any readable QR triggers a question; its payload does not select a specific question. QR URLs are never opened, and QR contents are not stored. Frames and selected images are processed only on the device. The camera stops on success, cancellation, page navigation or when the page is hidden. To resume after switching tabs, use **Start camera**.

Camera access needs browser permission and a secure context: use the HTTPS hosted app or localhost for reliable support. Local `file://` camera support varies by browser. If a camera is unavailable or blocked, choose **Choose a QR image** and select an image containing the code (up to 20 MB). This also works without camera access. The decoder is bundled locally; there is no CDN or remote scanning service.

## Third-party code
`dist/vendor/jsQR-1.4.0.js` is the unmodified jsQR 1.4.0 distribution from the npm package `jsqr`, https://github.com/cozmo/jsQR. Its Apache 2.0 license is included as `dist/vendor/jsQR-LICENSE.txt`. No package installation is required to run the exported app.

## Data
Source: `funergy_10112020.sql`, exported on 10 November 2020, via the extracted CSV. This snapshot has the same table data as `funergy_fixed_10112020.sql`. Some historical facts refer to the source date.

Reviewed on 1 December 2026. All 1,255 original approved, non-archived, complete localized records across 362 question IDs are retained. 279 localized records across 102 question IDs were corrected, covering incorrect answers, explanations and translations. Questions with missing dates, scope or assumptions were made precise while retaining their topic. Original IDs, languages and difficulty levels are preserved. Uncertain findings remain separately documented for further review; the audit does not certify every remaining claim.

The game selects one translation per question ID and language: Greek question 221 has two translations; it uses the first localized record (1125), omitting the duplicate during play. Effective playable counts: English 361, Italian 340, German 276, Greek 277; total 1,254 language versions. Five distinct obsolete URLs were identified (three missing pages, two unrelated/general redirects) and are absent from the corrected bank. Matching redirects are updated to the observed destination. Old sources that no longer support a rewritten explanation are also omitted. The link renderer keeps closing prose parentheses out of the URL.

`audit/corrections.json` records exact before/after fields, reasons and verification sources. `audit/summary.json` records counts and IDs. `audit/decisions.json` includes the remaining uncertain findings. `audit/link_decisions.json` and `audit/link_changes.json` document link checks and changes. These files are outside the deployed `dist/` folder. The portable ZIP includes the readable report and CSVs in `audit/`. The report supersedes the earlier removal proposal. Original SQL and CSV exports are unchanged. Author accounts, passwords, school secrets, and unrelated database tables are not shipped.

`questions.js` contains only question IDs, localization IDs, language, difficulty, question text, correct/incorrect choices, and explanations. The UI renders source text as text rather than HTML. Only explicit http/https URLs in explanations become links.

## Artwork and implementation
Original logo, mascot and house illustration are taken from the user-supplied `enCOMPASS-Funergy-master.zip`; retain the original owners’ rights. The quiz flow also follows the two-choice answer behavior in `funergy-ar-app-master.zip`. This is a new web implementation, not a build of the APK source. Difficulty is chosen manually; the original app's automatic promotion/demotion is not reproduced.

Files: `index.html`, `styles.css`, `app.js`, `engine.js`, `questions.js`, `scanner.js`, `scanner-ui.js`, `vendor/`, and `assets/`.

## Checks
Run `node tests/engine.test.cjs` from this repository for data validity, language filtering, difficulty selection, unique question IDs, shuffle integrity, answer randomization, round sizes, and score calculations. Run `node tests/cleanup.test.cjs` to verify every original localization is retained, corrections match the audit, and obsolete URLs are absent. Run `node --check dist/app.js` for syntax.

Run `node tests/scanner.test.cjs` for QR fixture decoding, camera cleanup, cancellation/permission races, and image fallback. The generated fixture uses qrcode 8.2 (test generation only); no Python dependency is needed to run tests or the app.
