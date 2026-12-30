# Adi Rosenstock’s portfolio


## Local preview

```sh
npm run dev
```

Open http://127.0.0.1:4173. There are no dependencies or build step.
`dist/` contains the complete deployable site. The homepage and projects share typography,
buttons, navigation, and photo styling in `styles.css`. The homepage uses `portfolio.css` for the
overall layout and `home-stories.css` for About, Experience, My toolkit and Reading.
Those four sections share a two-by-two sheet of decorative watercolor illustrations
in `assets/home-sketches.webp`. The seven project pages share `project-design.css` and the essay
archive and readers share `essays.css`. The Latin fonts in `assets/fonts/` come
from Fontsource, with their OFL licenses alongside the WOFF2 files.

The opening pairs the supplied professional portrait with an AI-generated
teal illustration of Costa Rica and the Chicago lakefront. On phones the
landscape moves behind the portrait. The illustration is decorative. The route
from Costa Rica to Evanston remains selectable text at every size.

## Content sources

- Adi’s `Rosenstock_Adi_Resume.pdf`, supplied December 26, 2026, covers education,
  the incoming Bloomberg role in New York starting July 2027, internships,
  achievements, technical skills, interests, and leadership.
- [GitHub profile](https://github.com/AdiRosenstock) and linked project repositories:
  project descriptions, published code, competition results, and illustrated avatar.
- [LinkedIn](https://www.linkedin.com/in/adirosenstock): publicly indexed education,
  projects, and professional background. Direct full-profile retrieval was
  unavailable; the current résumé takes precedence over older indexed details.
- BanterBoost’s current live homepage, analytics page, and mini-league view:
  product capabilities and fresh screenshots captured October 4, 2026
  (America/Chicago). Its existing About page and approved public assets provide
  the founder biography, football portrait, and logo. The old lineup screenshot
  was replaced after review of the live product.
- [Recruiting Agent](https://github.com/AdiRosenstock/Recruiting_Agent) public README: startup-focused discovery, explainable scoring, fact-checked research, and human-reviewed outreach. Its drafts are never sent automatically.
- [README Preview](https://github.com/AdiRosenstock/readme-reader) public source: a single HTML file with GitHub-flavored Markdown preview, local drafts, import, and export. The original HTML is copied into `dist/tools/readme-preview/` as a live demo. Its rendering libraries load from a CDN; the source repository is the canonical place for updates.
- [STAT 362: Advanced Machine Learning](https://github.com/AdiRosenstock/STAT-362-Advanced-Machine-Learning) public coursework repository. The toolkit draws on completed notebooks covering gradient descent (Homework 1), SVMs and cross-validation (Homework 2), and clustering, dimensionality reduction, and anomaly detection (Homework 3).
- [The Paradox of Equality](https://github.com/AdiRosenstock/malthusian-rebellion), reviewed October 26, 2026: individual ECON 324: Western Economic History coursework. The public README supplies the model, analytical equilibria, 5,000 Monte Carlo runs per scenario, and sensitivity results. Present the findings within the fixed-land, fixed-technology Malthusian assumptions; do not describe them as empirical historical estimates or modern policy predictions. The original `Appendix/Figure2.png` is bundled unchanged as `dist/assets/malthusian-rebellion/monte-carlo.png`, from commit `6124b93bf4a182910daa7b60100f8433be6fcb5b`. The custom SVG plots the deterministic baseline consumption gain, `100 × (2^(0.65^t) − 1)`, for generations 0–15 after rebellion; it is distinct from the Monte Carlo output.
- Brief Intelligence: Adi's [public demo](https://www.youtube.com/watch?v=GVULpFCQ97A), the team's [public data/classification pipeline](https://github.com/ZBraffmanNorthwestern/briefintelligence), private app commit history, and the team's final report support the project page. Northwestern's [faculty profile](https://www.law.northwestern.edu/faculty/profiles/AmparoGrauRuiz/) confirms Professor Maria Amparo Grau Ruiz's affiliation. Credit the three-person team, distinguish Adi's search/interface work, and keep private app files and configuration out of the site.
- Organization logos supplied by Adi, with official links to Bloomberg, impaKt,
  MusclePoints (now MUSCLE), Vértice, and Hanoar Hatzioni. Role details and dates
  come from the résumé. The Bloomberg experience links to Adi’s supplied
  recommendation letter, bundled as a public PDF in `dist/assets/`.

- Toolkit logos are served locally. The ChatGPT, Codex, Claude, Claude Code,
  and MCP marks come from [Lobe Icons](https://github.com/lobehub/lobe-icons)
  (`@lobehub/icons-static-svg` 1.102.0); the HTML, CSS, GitHub Actions, and
  GitHub marks come from [Devicon](https://github.com/devicons/devicon) 2.18.0.
  Cursor uses the cube from its [brand kit](https://cursor.com/brand). Muse,
  Stripe, CatBoost, and Apache Iceberg use the icons published by their own
  sites ([Muse](https://muse.ai/), [Stripe](https://stripe.com/newsroom/information),
  [CatBoost](https://catboost.ai/docs/en/), [Apache Iceberg](https://iceberg.apache.org/)).
  The Pyodide badge is extracted from the [Pyodide documentation logo](https://pyodide.org/en/stable/_static/pyodide-logo-light.svg),
  and the XGBoost symbol is based on the blue X in the [XGBoost wordmark](https://xgboost.ai/images/logo/xgboost-logo.png).
  The portfolio uses its own symbols for concepts such as SQL and for entries such as Dots and Lunr.js.
  Devicon also supplies the Tailwind CSS, Vite, Playwright, pytest, FastAPI,
  and SQLAlchemy marks. Lobe Icons supplies the Anthropic mark. TanStack
  Start and SciPy use assets from the [TanStack brand guide](https://tanstack.com/brand-guide)
  and the [SciPy website](https://scipy.org/).

- Project logos: IMC’s wordmark SVG from [its official site](https://www.imc.com/us),
  Airbnb’s original Bélo SVG from [its Newsroom](https://news.airbnb.com/images/belo.svg),
  and TikiData FC’s profile badge from [its public Instagram](https://www.instagram.com/tikidata.fc/).
  Bundled locally for the homepage previews and project story headers. IMC’s
  single-color wordmark uses ink on the light background; the other marks retain
  their original colors.

Internship results are résumé-reported. The portfolio does not claim that FPL’s
manager population is BanterBoost’s customer count. Trading results are team results.
Adi’s supplied résumé PDF is bundled in `dist/assets/` for the hero’s public
“View résumé” link, as requested. The PDF itself is unmodified.

## Interactions

- The opening uses Adi’s supplied professional portrait with a plain-language
  introduction. A quiet static pitch backdrop keeps the personal reference.
  Adi rejected a code/terminal treatment on October 29, 2026 because it was too
  technical for a general audience. There is no code panel or simulated data feed.
- Chiqui, the passing-ball animation, the kick control, and the match clock were
  removed at Adi’s request. A thin line indicates page progress. The switchable
  family photos and parent links live in About alongside the football biography.
- The map in About (`/#stadiums`) and the album at `/stadiums/` use the same
  `dist/stadiums/venues.js` records. Each visit has a stable link such as
  `/stadiums/?stadium=teddy`. Order reflects Adi’s list. Only the two
  California entries include matches and dates. On the stadium page, choosing
  a country on the overview filters both the gallery and the ticket arrows.
  “All countries” restores the full collection. The family photo in the header
  comes from About. The stadium photos are credited individually in the album.
- The globe in both views projects a local WebP of [NASA Blue Marble, August
  2004](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/)
  onto a sphere. Use a 2:1 equirectangular texture with north up. The homepage
  loads it near About. Selecting a globe pin moves into the country on the flat
  map. The Globe button clears the filters and returns to the full collection.
- On phones, vertical swipes over the map scroll the page. Drag sideways to
  spin the globe and pinch to zoom in either view. The map controls sit below
  the pins. Find jumps to the search and country filters. Choosing a gallery
  result brings its ticket into view, and Locate stadium returns to the map.
  In the expanded viewer, swipe across photos to browse or drag a model to rotate.
- The stadium page renders illustrative 3D miniatures in the browser. The
  model and photo tabs share the selected visit. The expanded model exports
  a transparent 2400 × 1500 PNG at the current rotation. Model colors and
  shapes follow the credited photos, including past versions of some grounds.
- The relief overview is a local Web Mercator rendering of Natural Earth II
  shaded relief and 1:50m country boundaries. Closer views use visible
  [OpenStreetMap tiles](https://operations.osmfoundation.org/policies/tiles/)
  with the browser’s normal caching. The local overview, pins, names, and
  photos remain available when street tiles fail.
- For a new stadium, add the record, its matching illustration settings in
  `dist/stadiums/models.js`, and both `photos/<id>.webp` and
  `thumbs/<id>.webp` (480 × 304), including source and license information. Update the
  counts, plain HTML list and asset version hashes in both pages.
- The opening names software engineering, data engineering, data science,
  product management, finance, and quantitative research. The design favors
  open image/text spreads and a two-column project gallery. Credential rows,
  preview diagrams, project lessons, and the contact form have no decorative
  outer cards. Tabs use underlines; real controls and artifacts remain legible.
- Design references reviewed: [Rauno Freiberg](https://rauno.me/) for deliberate
  typography and [Emil Kowalski](https://emilkowal.ski/) for restraint. The final
  design uses white, ink and teal, readable project summaries, consistent
  experience and toolkit layouts; a compact bookshelf; and a clear contact form.
- The selected work filters use `?work=products`, `?work=data`, `?work=quant` or
  `?work=football` with `#projects`. The browser history restores the selection.
  Each entry declares its categories in `data-topics`. The unfiltered view
  includes every project and is also the fallback when JavaScript is disabled.
- The Brief Intelligence demo and football highlights load their YouTube players
  after the visitor presses Play. Filtering Brief Intelligence out of view
  stops its video. Both videos have direct links.
- The Paradox of Equality homepage preview traces its deterministic consumption
  curve, follows it with a moving point, and highlights the below-1% milestone at
  generation 10. The eight-second cycle uses the shared visible-card observer;
  it freezes offscreen or when the document is hidden. Pause motion and system
  reduced motion show the complete static chart. Both previews use the same model coordinates; the inline
  homepage path samples every 0.1 generation and the marker every 0.5 generation.
- The Paradox of Equality project hero has an interactive deterministic walkthrough
  in `economics-explorer.js` and `economics-explorer.css`. Its village, graphs, and
  equations share a timeline from immediately before rebellion through 15 generations
  afterward. Play/pause, keyboard scrubbing, and milestone buttons update the same
  exact model: population ratio `2^((1 - 0.65^t) / 0.35)`, consumption ratio
  `2^(0.65^t)`, and output ratio equal to the population ratio raised to 0.65.
  Graphs compare consumption, population, and total output against continued
  extraction. The walkthrough shows six live outcomes: total output, population,
  output per worker, retained income per worker, consumption per worker, and
  expected surviving children per worker. Each shows its original pre-rebellion
  value plus a population/output multiple or signed per-worker percentage change.
  Per-worker values use three decimals so small late-generation gains stay visible.
  All outcomes update with playback, milestone controls, and keyboard scrubbing.
  Village people are rounded illustrations (about 3,500 workers each);
  numerical results are calculated without rounding. Playback pauses offscreen or
  with a hidden document; shared pause and reduced motion stop it while leaving
  manual controls available. The static consumption SVG remains the no-JavaScript
  fallback. “Follow the equations” expands the production, household, and equilibrium
  derivation. These illustrations remain distinct from the original Monte Carlo figure.
- The opening defines the Malthusian feedback loop before introducing the rebellion.
  The simulation lab near the start runs the production, household, and population
  equations with editable extraction rates, a one-time productivity improvement,
  ongoing technology growth, the labor exponent, preferences for children, and
  child costs. Land and the horizon (10–120 generations) are also editable in the
  Python parameter cell. Each run starts at its own pre-change equilibrium;
  changing household preferences recalculates that equilibrium. The default
  horizon is 30 generations. Sliders, presets, the timeline, and displayed code
  share one validated parameter object. The notebook uses Python assignments
  (`tau_before`, `tau_after`, `A_jump`, `tech_growth`, `alpha`, `gamma`, `rho`,
  `H`, `generations`) and shows the real Python model from
  `dist/assets/malthusian-rebellion/simulation.py`. Run cell or Shift+Enter runs
  the Python source in an isolated module worker and uses its returned results
  for the graphs. Sliders use an instant JavaScript equivalent; tests compare
  every output against Python. Preview output is labeled separately from executed
  Python output. Python errors retain the previous results and editable source.
  “Restore original values” is available beside Run cell and in the slider panel.
  It stops an active Python run and restores all baseline parameters, the Python
  source cell, and the corresponding graphs/output, with visible confirmation.
  A Stop button and time limits terminate long-running cells without blocking
  the page. The worker loads Pyodide 314.0.7 from jsDelivr only on the first Run
  cell action, following its [official worker documentation](https://pyodide.org/en/stable/usage/webworker.html).
  Ordinary browsing and sliders do not download the Python runtime. The notebook
  has copy-Python and `.ipynb` download controls, with parameter, model, result,
  and Matplotlib graph cells and Python 3 kernel metadata. Downloads preserve
  the current parameter source, including comments and arithmetic expressions.
  Continual technology growth is explicitly labeled as an extension of the paper's
  fixed-technology setup. Its income limit is `(rho/gamma) * (1+g)^(1/(1-alpha))`;
  population keeps growing, so there is no stationary population in that case.
  This lab is deterministic and is distinguished from the study's Monte Carlo
  figure. Shared motion pause, reduced motion, and offscreen/hidden-page pauses
  apply to transition playback. `npm run check` includes analytical-transition,
  equilibrium, parameter-validation, cross-language, copied-Python, and notebook
  tests in `tests/economics-lab.test.mjs`; Python 3 is required for those checks.
- Homepage scroll entrances use one restrained movement; content reveals once,
  and keyboard focus makes pending content visible immediately. The header
  keeps the motion pause control available throughout the page.
- A persistent pause control and system reduced-motion preference stop ambient motion.
  Pausing also reveals all content immediately. Hero motion pauses offscreen,
  and all content remains visible when JavaScript is disabled.
- The About section cycles between Adi’s supplied matchday photo with his dad
  and the family photo at Cerro Chirripó. Both are copied unchanged into `dist/assets/`.
  Click the photo or its caption control to switch; both controls support keyboard
  activation and the existing motion-aware fade. Handwritten notes and arrows
  link Eitan Rosenstock and Katherine Gutreiman to their LinkedIn profiles, with
  the arrows repositioned for each photo and the mom note only shown on the hike.
  Captions, dimensions, button labels, and alt text update with the photo.
  The supplied professional headshot leads the hero. The AI office portrait
  and its disclosure are not used on the homepage.
- Project pages carry the homepage’s typography, light navigation, spacing,
  button styles, reading progress, and footer. Each keeps its own accent and demo.
  Each entry links to the next in a continuous loop through all seven pages.
  The gallery, project introductions, and next links reuse the same illustrations
  from `assets/project-sketches.webp`. The last two pictures on the sheet are
  the notebook in Essays and the paper plane in Contact. The original source
  figures and product demos remain separate from this decorative artwork.
  Story pages use a narrow section index, readable prose, a separate facts row,
  and simpler process and decision sections. Mobile stacks these in reading order.
  The old match clock is replaced by a thin progress line with 0–100% accessible
  values. Trading sketches, validation folds, guest/host journeys, tactical
  playback, the economics walkthrough, and the executable notebook are preserved.
- Prominent Northwestern and Bloomberg hero buttons open résumé-grounded details.
  BanterBoost retains its existing website link and native detail dialog.
- Brief Intelligence, IMC Prosperity 3, Hearing Risk, Airbnb classification, DOMUS, TikiData FC, and The Paradox of Equality
  have dedicated, shareable project pages. Homepage cards open these pages,
  with direct source/product links retained only where public. Public case studies include project context,
  approach, build details, a key decision, and references for deeper exploration.
  Pages have section navigation, copy-link feedback, and links to the next project.
  Every page respects the shared motion preference and has a pause control.
  IMC has switchable strategy sketches. Airbnb illustrates five-fold validation. DOMUS
  switches between guest and host journeys; TikiData has a playable passing move.
  SVG backgrounds and page-specific palettes relate each scene to its project.
  Public case studies include a specific reading cue beside their original artifacts.
  Interactive illustrations are distinguished from actual project screenshots,
  results, and analysis figures. Content remains visible without JavaScript.
- The STAT 362 gallery entry links directly to the public coursework notebooks.
- Project cards lead with titles and visuals. The About biography is always shown. Role descriptions and leadership
  use native disclosure controls so visitors choose the depth. The experience timeline
  separates the upcoming New York role from the Princeton internship and its results.
- The homepage hero introduces software engineering and data science in plain
  language; experience and skills retain the finance and product details. A Reading section lists books Adi supplied; *Good to
  Great* is marked currently reading and *Never Split the Difference* is marked
  as his all-time favorite. Covers come from the Open Library Covers API, with
  original image URLs in `dist/assets/books/sources.json`. The section also
  recommends How to Take Over the World (Ben Wilson) and Founders (David Senra),
  with the Spotify links Adi supplied. Update the reading status when it changes.
- The BanterBoost preview embeds the actual live public analytics and mini-league
  pages, with working view controls and a link to open the selected page. Sign-in
  opens BanterBoost in a new tab. Its origin restriction blocks localhost embeds;
  verify the frame on `https://adirosenstock.github.io` after publishing. Preserve
  the live iframe when changing the portfolio's layout.
  Its companion compares season points and next-match forecasts for Haaland,
  Palmer, Saka, and Rashford. The date reflects BanterBoost's data snapshot.
  The link below the chart opens current forecasts. The portraits are AI illustrations.
- Mobile navigation opens and closes with an accessible toggle and Escape.
- External sites, documents and full-size media open in a new tab. Project
  stories, essay readers and same-page anchors stay in the current tab.
  The ECON 324 paper links open the original PDF directly at
  `assets/malthusian-rebellion/The_Paradox_of_Equality.pdf`; the file is copied
  unchanged from project commit `6124b93bf4a182910daa7b60100f8433be6fcb5b`.
- Visitors can write a message in the contact form without leaving the page.
  Name, reply email, and message are delivered to Adi’s Northwestern inbox through
  FormSubmit, with required-field validation, a spam honeypot, send progress, and
  confirmation. A failed or unconfirmed request preserves the typed message and
  offers retry or direct email. Repeated clicks cannot send parallel submissions.
- Direct email and copy remain available as alternative contact options.
- Navigation highlights the section in view; reduced motion disables smooth scrolling.

## Hosting

Hosted on [GitHub Pages](https://adirosenstock.github.io/).
The repository is [AdiRosenstock.github.io](https://github.com/AdiRosenstock/AdiRosenstock.github.io),
which makes GitHub Pages serve the portfolio at the account's root address.
The Pages workflow runs on pushes to `main`, every six hours, and on manual
dispatch. It runs the JavaScript checks and prepares `.pages/` from `dist/`.
`npm run prepare:pages -- --refresh-banterboost` also refreshes the homepage
card from BanterBoost's public player outlook. A failed fetch or invalid
response stops publication and leaves the last successful site live.
Relative asset and navigation paths work at the root without a build dependency.

The generated artifact also retains `/AdiRosenstock.io/` asset paths and redirects
its former HTML routes to the new root, preserving query strings and section
anchors. Both retired project URLs redirect to `/#projects` and retain query
strings, including when accessed under `/AdiRosenstock.io/`.
`.pages/` is ignored; edit the original files in `dist/`.

For rollback, revert the root-address migration commit, rename the repository back
to `AdiRosenstock.io`, update the local `origin` to that repository, and rerun the
Pages workflow. The rename preserves the repository history and settings.

The HTML references CSS and JavaScript with a 12-character SHA-256 query string.
Refresh each query string when the corresponding file changes so browsers fetch
the matching version after a deployment. `npm run check` verifies these hashes,
local assets and internal links, including section anchors.

The unused Sites identity in `.openai/hosting.json` is retained for continuity.
GitHub Pages is the live provider. Do not store credentials in files.

## Project pages

The complete static pages live in `dist/projects/<slug>/index.html` and share
`dist/projects.css`, `dist/project-scenes.css`, and `dist/projects.js`.
All project pages also use `dist/motion.css` and `dist/motion.js` for shared interactions.
The scene stylesheet defines each project's visual identity, illustrations,
responsive layouts, and reduced-motion behavior. There is no build step. The preview
server supports directory indexes; use `PORT=4174 npm run dev` for another port.
Run `npm run check` before publishing, then check local asset/anchor references
and affected desktop/mobile interactions in the browser.

- `projects/brief-intelligence/`: Northwestern Pritzker School of Law team project, with the public video demo, search contribution, and team pipeline attribution.
- `projects/imc-prosperity/`: team results, strategies, and the five competition rounds.
- `projects/hearing-risk/` compares volatility forecasts from market history, earnings call transcripts and acoustic data.
- `projects/airbnb-classification/`: methodology, result, and the existing full HTML report.
- `projects/domus/`: WildHacks team project, host/guest flows, and dependency attribution.
- `projects/tikidata-fc/`: football analyses, original figures, notebooks, and social visuals.
- `projects/malthusian-rebellion/`: ECON 324 model and simulation study, deterministic consumption curve, original Monte Carlo figure, model assumptions, and links to the paper and notebook. The homepage card and project page share `dist/economics.css`.

New content is grounded in the public project repositories. DOMUS's table artwork
comes from `public/images/hero-meal.png`. TikiData figures come from
`Expected_Goal_Premier_League_Players/premier_league_goals_vs_xg.png` and
`Hidden_Gems_Top_5_Leagues/U23_Hidden_Gems_Graph.png`; they are saved analysis
outputs, not live player statistics. Trading strategy descriptions and rankings are team
results from the public competition write-up. BanterBoost has no new project page.

## Contact delivery

The contact form posts to FormSubmit’s AJAX endpoint for
`adirosenstock2026@u.northwestern.edu`. `dist/contact.js` handles submission and
accessible status messages; no secret keys are stored in the client. FormSubmit
requires a one-time activation email to the recipient before accepting messages.
Do not treat a setup response requesting activation as successful delivery.

The native form action remains available if JavaScript is unavailable. It uses
FormSubmit’s normal flow and returns to `?message=sent#contact`. The provider’s
default CAPTCHA applies to that native flow. AJAX submissions use the honeypot.
There are no attachments or automatic replies to visitors. Shared CSS and
`contact.js` references use content hashes, as do the existing scripts.

For delivery checks, send only a clearly labeled setup/test message to Adi’s inbox;
use mocked responses for success, error, and retry behavior. Confirm the provider
accepts submissions after inbox activation before calling delivery ready.

## Toolkit and logos

The toolkit keeps names alongside decorative technology logos, with each category
visible by default, including when JavaScript is disabled. With JavaScript enabled,
`script.js` filters the existing entries by skill or category name and announces
the number of matches. A query of C or R matches just that programming language.
Skills come from the current résumé, Adi’s GitHub profile, the TikiData FC write-up, and the Airbnb
classification notebook/methodology. No proficiency ratings are invented.

Twenty-one SVG logos are bundled in `dist/assets/skills/` from
[Devicon](https://github.com/devicons/devicon), pinned to revision
`7330accdbc47e2dc0c19789a48533c4a3c50fe58`. That folder contains the MIT license
and original source URLs/checksums in `sources.json`. Entries without a suitable
brand logo use a custom symbol alongside the text label.

### Automatic demos and navigation

Visual project demos start on entry: the football move loops with Replay, trading
strategies and validation folds cycle, guest/host journeys alternate, and the
economics walkthrough starts its timeline. Manual control takes over. Shared
pause, reduced motion, offscreen state, and hidden tabs suspend automatic work.
Internal portfolio pages and anchors stay in the current tab; external sites and
original documents remain separate tabs. No Python cell or external video is
started automatically.

### Homepage composition

The homepage uses a white base with ink and teal, quiet neutral section surfaces,
and individual project colors in the artwork. The sage/olive page and dark contact
section were rejected. The opening pairs a compact introduction with the real
portrait; the live BanterBoost preview uses an unscaled mobile viewport inside a
tall phone frame, starting with the mini-league. Analytics remains available from
the preview controls. Smaller projects
use an aligned two-column gallery with artwork above unboxed descriptions.
Experience and toolkit headings sit beside their content on desktop. The Reading
shelf wraps from six covers per row to three or two on narrower screens. Brief
Intelligence shares the same video cover and player on the homepage and project
page. The player loads only when someone chooses Play.

`home-scroll.js` adds artwork entrances, heading slides, book-cover lifts, and
small scroll offsets for visible artwork. Text stays visible throughout; there
are no delayed blank regions. It stops animations and resets offsets for shared
pause, reduced motion, and hidden tabs. Scroll updates use one scheduled animation
frame and only measure visible scenes.
