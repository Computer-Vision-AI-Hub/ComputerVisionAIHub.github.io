# ComputerVisionAIHub.github.io

Landing page for the Computer Vision AI Hub projects, served by GitHub Pages.
It is a plain static site: no build step, no framework.

```
index.html          page content (header, hero, projects, pipeline, models, get started, footer)
assets/site.css     all styles; colours and fonts are CSS variables at the top
assets/fonts.css    self-hosted font definitions
assets/fonts/       IBM Plex Sans, IBM Plex Mono, Space Grotesk (woff2)
assets/site.js      live model table (from the Library's models.json) and copy buttons
assets/favicon.svg  site icon
```

## Editing

- Text and links: edit `index.html` directly.
- Add a project: copy one `<article class="panel">` in the "Three projects" section
  and change `grid-3` to the number of columns you want in `assets/site.css`.
- The model table updates itself from the Library catalog. The rows in `index.html`
  are only a fallback for when that catalog can't be loaded.

## Preview locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
