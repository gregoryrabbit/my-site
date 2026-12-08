# Paul Coombs — portfolio site

Static HTML, CSS and JavaScript. No build step. Design source: the Paper file "Web Portfolio v1" (formerly "Sincere forest", file id `01M78SMEJ0SJQFD89C05DWNSGF`). See `CLAUDE.md` for working notes.

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:5173. `npm start` serves `site/` with `http-server` (caching off). Without Node, `python3 -m http.server 5173 --bind 127.0.0.1 --directory site` works too, and Claude Code can use the `portfolio-site` entry in `.claude/launch.json`.

## Pages

| File | Page |
| --- | --- |
| `site/index.html` | Home: hero, Work, About, Experience, Approach, Contact |
| `site/work-snyk.html`, `work-ig.html`, `work-pvcase.html` | Work (segmented control; nav "Work" opens Snyk) |
| `site/approach.html` | Approach (four opinions) |
| `site/lab/button-08.html` | Scratch experiment, not linked |

There is no About or Skills page. About, Experience and Contact live on the homepage.

## Structure

- `site/assets/css/site.css` — design tokens, layout, hover and press states, responsive rules.
- `site/assets/js/site.js` — injects the shared nav and footer, nav scroll-spy (home), external links in a new tab, copy-to-clipboard, scroll progress bar, reveal-on-scroll and parallax.
- `site/img/` — project images (IG, Snyk, PVcase).
- `site/assets/Paul-Coombs-Resume.pdf` — the Contact "Download my resume" link. Replace this file to update it.

## Interaction notes

- Nav (Work, About, Approach, Contact): on the homepage these are in-page anchors with scroll-spy; on subpages Work and Approach go to their own pages and About and Contact go to the homepage anchors.
- Hover and `:active` states on nav, cards, arrow buttons, topics, copy button and the segmented control. Approach page rows have no hover.
- Contact: the copy icon next to the email copies it to the clipboard and shows a "Copied" tooltip.
- Parallax: hero text, images inside their frames, large page titles, sticky left-hand headings.
- Page transitions use the View Transitions API (Chrome-based browsers); other browsers navigate normally.
- All motion is disabled under `prefers-reduced-motion`.
- Archivo loads from Google Fonts, so fonts need a network connection.
