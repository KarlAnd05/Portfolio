# karland05.github.io

Karl Andraos's portfolio. Plain HTML, CSS and JavaScript with no build step.

- `index.html`: the whole page. The route map's roads are inline SVG drawn from OpenStreetMap data (ODbL). The "Where I've used" text for each tool lives here too, in `<template data-for="…">` blocks near the end of the Stack section.
- `styles.css`: Beirut street plates: cobalt enamel plates on a concrete-grey ground, white enamel panels for the facts. Barlow Condensed for plate lettering, Barlow for text and Noto Kufi Arabic for the Arabic on the plates, all self-hosted in `assets/fonts/`. The Arabic file is subset to the letters the plates use, so it is only 5 KB.
- `main.js`: the lit nav plate, the route map that follows the job you're reading, the tool picker and the Beirut-time line. The page reads fine without it.
- `assets/`: images, fonts, the favicon and the CV PDF.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Put it online with GitHub Pages

This folder is the `main` branch of https://github.com/KarlAnd05/Portfolio.

1. In that repository, open Settings → Pages.
2. Set the source to "Deploy from a branch", `main`, `/ (root)`, and save.

The site will be live at https://karland05.github.io/Portfolio/. The `og:url`, `og:image` and canonical tags in `index.html` already point there. If you move the site to another address, update those three tags.

## Updating

- Replace a project screenshot by saving a new `.webp` under `assets/img/` with the same name.
- Replace the CV by saving the new PDF as `assets/Karl-Andraos-CV.pdf`.
- If you add Arabic words to a plate that use letters not already on the page, download a new subset of Noto Kufi Arabic 700 that includes them (Google Fonts' `css2?family=Noto+Kufi+Arabic:wght@700&text=…` gives one), save it over `assets/fonts/noto-kufi-arabic-700-plates.woff2`, and update the `unicode-range` in `styles.css`. Otherwise those letters fall back to a system font.
