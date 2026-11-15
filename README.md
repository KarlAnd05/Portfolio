# karland05.github.io

Karl Andraos's portfolio. Plain HTML, CSS and JavaScript with no build step.

- `index.html`: the whole page. The route map's roads are inline SVG drawn from OpenStreetMap data (ODbL).
- `styles.css`: one typeface (Archivo, from Google Fonts), one ground, one ink and one accent.
- `main.js`: the route map, the Beirut-time clock, and the scroll entrances. The page reads fine without it.
- `assets/`: images, the favicon and the CV PDF.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Put it online with GitHub Pages

1. Create a public repository named `KarlAnd05.github.io`.
2. Push the contents of this folder to its `main` branch.
3. Under Settings → Pages, set the source to "Deploy from a branch", `main`, `/ (root)`.

The site will be live at https://karland05.github.io. The `og:image` tag already points there.

## Updating

- Replace a project screenshot by saving a new `.webp` under `assets/img/` with the same name.
- Replace the CV by saving the new PDF as `assets/Karl-Andraos-CV.pdf`.
