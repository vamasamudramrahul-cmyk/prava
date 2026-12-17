# PRAVA

A website that teaches UI elements to beginners. Every lesson has a live example you can change, a copy-code button, and notes on when to use it, what to do and not do, and keyboard and accessibility basics.

Built with the real packages `@nvidia-elements/core`, `@nvidia-elements/themes` and `@nvidia-elements/styles`.

**159 lessons in 9 groups:** Buttons and actions (16, including the 10 Media controls), Forms and inputs (33, including the Monaco editors and Forms guides), Feedback and status (9), Navigation (6), Overlays (7), Data display (29, including 8 Data Grid topics), Layout (16, including Viewport), Foundations (24) and Patterns (19). Plus two sample screens: Login and Settings.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # makes the dist/ folder
npm run preview    # serve dist/ on http://127.0.0.1:4173
```

Needs Node 18 or newer.

## How it is built

- Plain JavaScript and [Vite](https://vite.dev). No framework.
- Hash routes (`#/group/forms`), so it works on any static host with no rewrite rules.
- Each lesson is one object in `src/data/*.js`: text, controls, variants, states, a `render` function, do and don't examples, and notes.
- `src/lesson.js` turns a lesson object into the page section.
- Light and dark theme follow the device first. Your choice, your "learned" marks and the sample settings are saved in `localStorage`.

### Add an element

Add an object to the right file in `src/data/` (copy a neighbour). The `render(state)` function returns the HTML for the live example and the copy-code button. Controls, presets, the code view, reset and the progress bar all work from that one object.

## Tests

The tests drive a real Chromium browser with Playwright (Python). They need `pip install playwright` and `playwright install chromium`.

```bash
tests/run.sh                          # every lesson at phone, tablet and desktop sizes
TEST=tests/flows.py tests/run.sh      # drawer, breadcrumb, search, theme, progress, sample screens
TEST=tests/overlays.py tests/run.sh   # dialogs, drawers, dropdowns, tooltips, toasts...
TEST=tests/interactive.py tests/run.sh # Foundations and Patterns that react to you
python3 tests/standalone.py           # runs every 'Full HTML file' as its own page
```

Set `SHOTS=./shots` to choose where screenshots are saved.

## Deploy

### Vercel
1. Push this repo to GitHub.
2. In Vercel choose **Add New > Project** and import the `prava` repo.
3. Vercel reads `vercel.json`: build command `npm run build`, output folder `dist`. Press **Deploy**.

### Netlify
1. Push this repo to GitHub.
2. In Netlify choose **Add new site > Import an existing project** and pick the `prava` repo.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish folder `dist`. Press **Deploy**.

Both give you a free `https://` address. (Copying to the clipboard needs `https` or `localhost`.)

## Not included yet

A few official examples that need their own scripts (for example drag-to-reorder grid rows) are skipped. Next ideas: a link for each lesson, and a phone / tablet / desktop preview switch.

## The code view

Each lesson has two code tabs. **Full HTML file** runs as it is: save it as `index.html` and open it in a browser (it loads Elements from the jsDelivr CDN, and Markdown and Media from esm.sh, so it needs internet). **For an npm project** shows the import line and the markup for a Vite or similar project.

The scripts for the live examples are saved by `npm run gen` (it runs before every build).
