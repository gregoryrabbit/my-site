# Working notes for Claude

Portfolio site for Paul Coombs. Static site in `site/`, designed in Paper. See `README.md` for run instructions and the page list.

## Default process

1. Make design changes in the Paper file first.
2. Stop and let the user review them in Paper.
3. Update the local HTML/CSS/JS in `site/` only when the user says to.

Don't edit the site in the same step as Paper unless the user asks for both.

## Source of truth

- Paper file `01M78SMEJ0SJQFD89C05DWNSGF` ("Web Portfolio v1"). The user edits it live and keeps duplicating the homepage frame, so **always re-read the frame the user links** (get_jsx / get_screenshot) before building. Do not rely on an earlier copy.
- Current design set (2026-12-02): the "v2" page `p-9-0`: Homepage `6U9-0`, Snyk `6YT-0`, IG `73D-0`, PVcase `77V-0`, Approach `7C2-0`, Contact hover board `7FA-0`. The site was synced to these on 2026-12-02. The old V2 row on the "Working" page (`5WK-0` etc.) is now an empty or stale copy. Some bullets in Paper are hidden (`isVisible: false` on the Bullet frame, while the text layer reports visible); `find_nodes` still returns them, so check the frame before copying text.
- Reference designs: on page `p-1-0`, everything placed underneath the "Working reference design" label frame `2VD-0` (https://app.paper.design/file/01M78SMEJ0SJQFD89C05DWNSGF/p-1-0/2VD-0, at canvas y ≈ 6736) is reference material. The label frame itself is empty, so find the designs by position below it.
- Copy must match Paper exactly. The user had a full typo and clarity pass done on 2026-12-02 (Paper first, then the site). Flag new typos, do not fix them silently.
- Compare section heights against Paper at 1440px wide (`document.documentElement.scrollHeight` vs the frame height) to check fidelity.

## Design tokens

Archivo only (Light 300 for H1/H2, Medium for eyebrows and nav, Bold for labels). `--ink #0B0B10`, `--bg #FAFAF8`, `--blue #2340E0`, `--blue-tint #EEF1FD`, `--muted #5C6070`, `--line #A2B2EE` (periwinkle, user's call 2026-12-01; was #E3E5EB). Keep the off-white background. The user rejected a full cobalt Contact panel as "too strong".

## Current homepage (matches Paper 2OT-0)

Hero ("Hired for change, not maintenance.") → Work (3 cards: Snyk, IG, PVcase) → About (5 items) → Experience (PVcase, Snyk, IG) → Approach (4 topics, links to `approach.html#opinion-N`) → Contact (Email with copy icon, LinkedIn, Resume download) → Footer. Card eyebrows carry the case numbers (grey "01" + blue "SNYK"), matching the work segmented control. Experience hovers move but don't turn blue. Each Experience column shows the title under the company name (`.exp-title`, muted 17px, 16px on mobile): PVcase and IG "Head of Product Design", Snyk "Director of Product Design" (user's call, 2026-12-11). Company order is Snyk, IG, PVcase everywhere (user's call, 2026-11-20), except Experience, which is PVcase, Snyk, IG (user's change in Paper, 2026-12-07). PVcase dates are "2024 – 2026" in the light chip everywhere; no chip uses the solid blue `.pill.now` any more.

Mobile (≤640px) follows Paper "Website / Homepage / Mobile" `88Q-0` and "Menu open (viewport)" `8CU-0` (2026-12-07): logo + "Menu" button instead of nav links, fixed 73px header on every page, no section spacers, Approach arrows always shown. The menu is a sheet under the header plus a grey mask (`#DDDDDDBF`); the sheet stops short so the mask is always visible near the thumb, and tapping the mask closes the menu (user's call). Built in `site.js` (`.menu-btn`, `.menu-sheet`, `.menu-mask`). Work and Approach heading arrows are hidden in Paper, so the site has none. Paper has 81px spacers above Work, About, Experience, Approach and Contact (`margin-top: 81px` in CSS), and two more between Contact and the footer (`#contact { margin-bottom: 162px }`). Every footer has a 1px `--line` rule above it. Skills was removed from the design. About page was removed; Resume is no longer in the nav.

Arrow buttons (Work cards, Approach topics) are a white disc with a cobalt outline and arrow, shown on card or topic hover. No pressed or glow state (user's call, 2026-12-01). The Work card hover is drawn on the "Website / Homepage / Work hover states" board on the v2 page (2026-12-11): image zooms to 105%, arrow button top right, title blue and 6px right.

Contact hovers follow the "Website / Homepage / Contact hover states" board (`3H5-0`): the email address and copy icon are one `<button class="copy-link">` (click copies, both turn blue; the icon has no hover of its own). All three Contact links use the footer link hover (user's call, 2026-11-20): text and icon turn blue and a 1px underline draws in from the left under the text only. The Paper hover board shows this too. The Contact list has no visible labels. Each Contact link has a leading icon (copy, outward arrow, download), flush with the column edge, drawn as 1.5px outline strokes; the gaps are set optically so every icon sits ~10px from its text (user's call, 2026-12-11). The resume link reads "download my resume" (lowercase, in Paper).

Work pages: switching projects via the segmented control must not animate the "Work" title or intro. `site.js` sets a `segNav` sessionStorage flag on click, and an inline `<head>` script on each work page turns it into `html.seg-nav`, which disables the rise and fade and shows the first case study section without its reveal. The click waits 120ms before navigating; it was 320ms, which the user found too long. The header block also has `view-transition-name: work-title` with no animation. Arriving any other way still plays the intro.

Nav is Work, About, Experience, Approach, Contact (injected by `site.js`; Experience added 2026-12-11, also item 03 in the mobile menu). From other pages, Work, About, Experience and Contact link to `index.html#work`, `#about`, `#experience` and `#contact`. Work stays highlighted on the case study pages. Smooth scrolling was swallowing the jump to the section on load, so `site.js` scrolls there itself (`jumpToHash`). Fixed header, no overscroll bounce. The homepage nav is 101px at the top and shrinks to 65px once scrolled (`.scrolled`, 18px padding). Work and Approach pages always use the 65px compact nav (`--nav-h: 65px`), so the header doesn't jump between pages (user's call, 2026-11-20). Arrow buttons (`.arrow-btn`, work cards and Approach topics) use the "Misregistered blue" design from `site/lab/button-08.html`: shown on card or topic hover as a plain cobalt-outlined disc; pressing the icon itself shows a cobalt glow (`.is-merged`, user's call, 2026-12-01). The logo loads with a `.rest` class that blocks its hover until the pointer moves off it, so clicking it doesn't reopen the page in the hover state (user's call, 2026-12-01). The scroll progress bar was removed the same day. Between pages the header eases from the previous page's height to the new one: `site.js` stores `navH` (tall/compact) in sessionStorage on `pagehide`, and the next page adds `.from-tall` or `.from-compact` before the nav is injected, then removes it after two frames so the padding transition runs (user's call, 2026-12-01). Animations and CSS transitions don't run in the preview pane, so measure with `transition: none`. Inactive links must not shift when the active page changes (hidden bold `::before` width reservation).

## Gotchas

- Preview server: `.claude/launch.json` config `portfolio-site` (port 5173). The app sometimes stops it; restart with `preview_start` or the python command in the README. Its `--directory` is the absolute path `/Users/paul/git/my-site/site`. The relative `site` once served 404s after a shell `cd` moved the session into `site/` (2026-12-08). Don't `cd` into subfolders; use absolute paths. The repo was called `portfolio-website-v1` on the user's previous Mac and is `my-site` here.
- Every page links `site.css` and `site.js` with a `?v=` tag. Bump it on all five pages after any CSS or JS change, or the user's own browser shows stale styles (it happened on 2026-11-20 with the card numbers).
- The browser pane caches CSS and JS. After edits, run `fetch(url, {cache: 'reload'})` for the CSS, JS and HTML, then `location.reload()`. Screenshots taken right after load can show the hero mid-animation; wait or re-take.
- Smooth scrolling and animations may not run while the pane is hidden. Use `scrollIntoView` with `scroll-behavior: auto` to test anchors.
- Resize the pane to 1440x900 to compare with Paper, and reset with `preset: "desktop"` when done.
- `~/Downloads/Archivo,Montserrat` is not readable from the sandbox (EPERM); fonts come from Google Fonts instead.
- Paper `export` writes to `~/Downloads`, which is unreadable here even outside the sandbox. To get raster images, use the node's `backgroundImage` URL (`find_nodes` on `background-image`) and `curl` it with the sandbox off. Project source images live on the "Work" slides artboard `T1-0`.
- Resume PDF was copied from `~/Documents/claude/my value prop/Paul Coombs Resume.pdf` and the user confirmed it is the right one.
- Paper MCP: load tool schemas with ToolSearch first (rename_nodes, update_styles, set_text_content, write_html, delete_nodes all take `updates` arrays or `nodeId`/`targetNodeId`). Call `finish_working_on_nodes` when done. Paper cannot delete pages. Extra artboard "Website / Work" and four empty "Website:" pages are the user's to remove.

Work pages (V2): intro (eyebrow + year pill, title, muted summary; Role/Context/Team/The problem rows) then "Part 1/2" sections with Problem/Approach/Result rows (`.case`, `.case-intro`, `.case-part`, `.bullets` in site.css). Paper spaces captions 48px below their images in these sections, so the site does too. Snyk ends with an "On measurement" closing. Each case study ends with a `.case-nav` row (previous/next, linear Snyk → IG → PVcase, user's call 2026-12-11) above the footer; it stacks on mobile.

## Open items


- All five pages were synced to Paper on 2026-11-20. Heights at 1440px vs Paper: home 4403/4399, Snyk 4643/4684, IG 6106/6058, PVcase 2570/2610, Approach 3280/3195.
- Open copy call (2026-12-02): Approach 04 claims upfront de-risking "is no longer needed". Left as the user wrote it. (The homepage PVcase line now says "Solar technical design…" in Paper, so it matches the PVcase page.)
- The Snyk legacy image is a composite: base screen `img/snyk-legacy-1.png` with two crops of `img/snyk-legacy-2.png` over its top bar, as in Paper `2YI-0`.
- Contact copy ("Hiring a design leader? Let's talk.") and the labels in the Contact list are in Paper, so they are the user's copy now.
