# EVERYMAN — A Day of Choices

An interactive personality quiz (static site, no backend).

## Deploy on GitHub Pages
1. Create a new GitHub repository and upload **everything in this folder** (keep the folder structure).
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. Open `https://<your-name>.github.io/<repo-name>/` after about a minute.

## Structure
- `index.html` — entry page
- `css/style.css` — all styles (scene images are referenced as `../images/<name>.jpg`)
- `js/app.js` — questions, scoring, scenes, music and rain (generated live with the Web Audio API)
- `images/` — 97 scene pictures (including `cover.jpg`)
- `.nojekyll` — tells GitHub Pages to serve the files as they are

## Notes
- Fonts load from Google Fonts; without internet the game falls back to system serif fonts.
- Sound starts after the first click or tap (browser rule).
- To open locally, use a small web server (for example `python3 -m http.server`) instead of double-clicking `index.html`.
