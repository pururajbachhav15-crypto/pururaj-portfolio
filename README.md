# Pururaj — Two-Path Portfolio

A static, mobile-friendly GitHub Pages portfolio with two independent puzzle gates.

## Structure
- `index.html` — homepage with Personal and Development & Projects paths
- `personal-puzzle.html` — riddle gate; answer: `shadow`
- `development-puzzle.html` — binary/ASCII gate; answer: `puru`
- `personal.html`, `personal-journey.html`, `personal-interests.html`, `personal-contact.html` — personal pages
- `development.html`, `development-skills.html`, `development-projects.html`, `development-experiments.html`, plus project detail pages
- `style.css`, `app.js` — shared styling and interactions

## Publish on GitHub Pages
This Android-friendly edition keeps all website files in one folder (flat structure). Extract the ZIP on your phone, then upload all extracted files together to the repository root. Do not upload only the ZIP file.
In GitHub: Settings → Pages → choose the branch you publish from and `/ (root)` (if using branch deployment), then save. If the repository already uses a GitHub Actions Pages workflow, keep that deployment method and ensure it publishes the repository root.

## Puzzle answers
- Personal: `shadow`
- Development: `puru`

The independent unlock states are stored in the visitor's browser using localStorage. This is a fun navigation gate, not secure authentication: static files can be inspected or opened directly by a technically skilled visitor.

## Customize
- Edit page text in the HTML files.
- Update the two GitHub profile links in `development/projects.html` with exact repository URLs for File to Markdown and UnemployGen.
- Add a real live-demo URL only after the project is deployed.
- Add a phone number only if you want it publicly displayed.
