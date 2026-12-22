# CLAUDE.md

Personal website of Dr.-Ing. Oliver De Candido. Jekyll site (no theme: `theme: null`), multi-page,
deep navy dark theme, plain CSS. Live at https://de-candido.com (`url` in `_config.yml`).
**Hosted on Cloudflare Pages**, which builds from this GitHub repo
(build command `bundle exec jekyll build`, output `_site`; Ruby from `.ruby-version`). `Gemfile.lock`
is committed and must keep the `x86_64-linux` platform (`bundle lock --add-platform x86_64-linux`)
so Cloudflare's Linux builder can install it. Gems mirror GitHub Pages (`github-pages` 233, Jekyll 3.10).

## Structure

- `_config.yml` — site metadata, profile links (`profiles.*`), plugins (jekyll-feed, jekyll-seo-tag,
  jekyll-sitemap; all on the GitHub Pages whitelist), essay permalink `/essays/:title/`.
  **`role` / `org` / `org_url` drive the home page headline**; change these for a job switch.
- `_data/*.yml` — all CV content. Pages loop over these; prefer editing data over markup.
  `updates.yml` feeds the home page "Updates" box (`_includes/updates.html`, first 3 entries; `type`
  book/role/paper/talk picks icon + tag). `management.yml` feeds the metric cards (big `figure` +
  `label`) in the "Research & Project Management" section below the Experience timeline.
  `publications.yml` is empty on purpose: the Research page shows the list only when it has entries.
- Pages: `index.html` (home), `experience.html` (`/experience/`, nav label "Experience", h1 "About"),
  `research.html`, `teaching.html`, `essays/index.html`, `404.html`. Inner pages use front matter
  `eyebrow` / `heading` / `lede`, rendered by `_layouts/page.html`.
- `_layouts/` — `default` (shell), `page` (inner pages, the default for all pages), `essay` (posts, the default for `_posts`).
- `_includes/` — `head`, `nav` (active state from `page.url`), `footer`, `icon` (inline SVG icons by
  `name`), `section-head` (h2 + rule + optional link), `essay-list` (reading time = words / 200).
- `_posts/` — essays (`YYYY-MM-DD-slug.md`); `_drafts/example-essay.md` is the template.
  The home page "Latest essays" section and essay list appear only when posts exist.
- `assets/css/site.css` — the only stylesheet. Design tokens on `:root` (bg `#0B1426`, surface `#13203A`,
  border `#1F2F4F`, text `#E6ECF5`, text-soft `#C9D4E5`, muted `#8FA3BF`, accent `#5EA8FF`, accent-2 `#8CC2FF`).
  Single breakpoint at 720px. Reuse tokens; don't hard-code new colours.
- `assets/js/site.js` — only script: adds the cal.com booking URL (`cal.com/decandido/chat`) to `.js-cal` links on view/hover/focus
  (URL assembled at runtime to deter scrapers). No jQuery or frameworks.
- `assets/fonts/` — self-hosted variable woff2: Inter (UI) and Source Serif 4 (essays). No external requests.
- `images/` — `me-480.jpg` is the web-sized portrait (source `me.png` is 2.8 MB; don't reference it).

## Conventions

- British spelling and Oxford commas in all copy ("budget, stakeholders, and risk"). Proper names keep
  their own spelling (Center for AI Safety, Convex Optimization Laboratory). Project counts: the stats
  strip says "5+ customer projects managed"; prose says "multiple OEM engagements". Content claims must come from Oliver's real experience; never invent
  titles, roles, papers or numbers (use "30+ research projects supervised", "30+ cohorts").
- New page: add `foo.html` with `permalink: /foo/` + eyebrow/heading/lede, and add it to `nav_items` in `_includes/nav.html`.
- `site.css` and `site.js` are linked with `?v={{ site.time | date: '%s' }}` because Cloudflare lets
  browsers cache assets for 4 hours; keep the suffix so each deploy is picked up immediately.
- Grids use `repeat(auto-fit, minmax(min(Npx, 100%), 1fr))` so they collapse on phones.

## Local preview

```sh
bundle install && bundle exec jekyll serve   # http://localhost:4000 ; add --drafts for drafts
```

On this Mac the system Ruby is 2.6 and `/usr/bin` developer tools (git, brew) fail with an Xcode
licence error. Workarounds: prefix git with `DEVELOPER_DIR=/Library/Developer/CommandLineTools`;
for Jekyll use a conda-forge Ruby 3.3 env with `c-compiler cxx-compiler make` and
`SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX.sdk` set during `bundle install`.
