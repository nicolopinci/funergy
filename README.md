# Funergy web quiz

A static HTML, CSS and JavaScript adaptation of the supplied Funergy single-player apps. No backend, API calls, framework, installation, or build step is needed.

## Run
Open `index.html` directly in a modern browser, or upload the contents of `dist/` to any static web host. In the portable ZIP, `index.html` is at the top level. Keep all files and the assets folder together. Question data is bundled as a classic JavaScript file so local `file://` use does not depend on fetch or a server.

## Play
Choose English, Italian, German, or Greek. The interface and question pool both change language. Choose all difficulties or levels 1–3, and a round of 10, 20, or all available questions. Questions and answer order are shuffled; each question ID occurs at most once in a round. A short pool produces a shorter round. Click either answer (or use 1/2). Answers lock after a single submission. The correct answer is always identified and shown explicitly, including after a mistake; explanations and safely rendered source links are displayed when available. Finish a round to see results and retry only missed questions. Switching language during play starts a fresh round in that language, retaining the difficulty and round-length settings.

Preferences are stored in localStorage when available. Scores and answers stay in memory for the current page; they are not sent to any service. Storage being unavailable does not prevent play. This is the single-player adaptation: camera/object recognition and QR/card scanning from the mobile apps are outside its scope.

## Data
Source: `funergy_10112020.sql`, exported on 10 November 2020, via the extracted CSV. This snapshot has the same table data as `funergy_fixed_10112020.sql`. Original question and answer wording is preserved (only outer whitespace is trimmed). No translations or new answers have been invented. Some facts reflect the source date.

The 1,267 localized records are filtered to approved, non-archived, complete records in the four supported languages (1,255 rows). The game selects one translation per question ID and language: Greek question 221 has two translations; it uses the first localized record (1125), omitting the duplicate during play. Effective playable counts: English 361, Italian 340, German 276, Greek 277; total 1,254 language versions. Twelve rows are excluded because they are unapproved, have an unspecified language, or contain incomplete question/answer text. Author accounts, passwords, school secrets, and unrelated database tables are not shipped.

`questions.js` contains only question IDs, localization IDs, language, difficulty, question text, correct/incorrect choices, and explanations. The UI renders source text as text rather than HTML. Only explicit http/https URLs in explanations become links.

## Artwork and implementation
Original logo, mascot and house illustration are taken from the user-supplied `enCOMPASS-Funergy-master.zip`; retain the original owners’ rights. The quiz flow also follows the two-choice answer behavior in `funergy-ar-app-master.zip`. This is a new web implementation, not a build of the APK source. Difficulty is chosen manually; the original app's automatic promotion/demotion is not reproduced.

Files: `index.html`, `styles.css`, `app.js`, `engine.js`, `questions.js`, and `assets/`.

