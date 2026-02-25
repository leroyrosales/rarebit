# Rarebit

![Rarebit](src/img/rarebitlogo.png)

**A free, open-source webcomic template** built in HTML and vanilla JavaScript. No WordPress, no Tumblr, no framework—just one HTML page, your comics, and full control over your domain.

- **Homepage:** [rarebit.neocities.org](https://rarebit.neocities.org)
- **Download:** [Latest release (v1.5)](https://rarebit.neocities.org/downloads/rarebit-1.5.zip)
- **Live demo:** [View the template in action](https://rarebit.neocities.org/rarebit/)

---

## Features

- **Single-page comic** — One HTML file; each strip gets its own URL via query params (e.g. `?pg=3`). Edit one page to change the layout everywhere.
- **Flexible navigation** — First / Previous / Next / Last buttons (text or images), click-to-advance on the comic image, and optional keyboard shortcuts (arrow keys, W/A/S/D).
- **Per-page data** — Title, alt text, and author notes for each strip, all defined in one config.
- **Auto scroll** — Optional jump-to-comic when changing pages so readers don’t scroll past the header every time.
- **Archive page** — Automatically lists all comics; configurable order (chronological or latest-first), chapters, thumbnails, and page numbers.
- **Segmented pages** — Support for one “page” made of multiple image files (e.g. for Webtoons-style vertical strips).
- **Subpages** — Example About and Character pages with a simple shared nav.
- **Config in one place** — Folder paths, file names, extensions, first-vs-latest on load, and toggles live in `comic_settings.js`.
- **Plain tech stack** — HTML, CSS, and vanilla JS. No build step required to use it; optional npm scripts for dev and minified deploy.

---

## Project structure

```
rarebit/
├── src/
│   ├── index.html          # Landing page (this repo’s site)
│   ├── css/
│   │   └── index.css       # Styles for the landing page
│   ├── img/                # Assets for the landing page
│   └── rarebit/            # The actual webcomic template (demo + reusable template)
│       ├── index.html      # Main comic page
│       ├── about.html      # Example about page
│       ├── archive.html    # Auto-generated archive
│       ├── characters.html # Example character page
│       ├── css/style.css   # Comic template styles
│       ├── js/
│       │   ├── comic_settings.js  # ← Start here: page count, paths, per-page data
│       │   ├── comic_show.js      # Renders current strip, nav, title, notes
│       │   ├── comic_header.js   # Logo + nav
│       │   ├── comic_footer.js   # Footer
│       │   └── comic_archive.js  # Archive list
│       └── img/            # Comics, thumbs, nav assets (replace with your own)
├── scripts/
│   └── minify-css.js       # Minifies landing CSS in CI
├── package.json
├── vite.config.js
└── README.md
```

To **use Rarebit for your own comic**, copy the contents of `src/rarebit/` (or the release zip) to your site, then edit `comic_settings.js` and drop in your images.

---

## Development

Requirements: **Node.js 18+** (or 20+ recommended).

| Command | Description |
|--------|-------------|
| `npm install` | Install dependencies (Vite, clean-css for build). |
| `npm run dev` or `npm start` | Start the dev server at [http://localhost:3000](http://localhost:3000). |
| `npm run build` | Minify `src/css/index.css` (runs in CI before deploy; no-op when not in CI). |
| `npm run preview` | Preview the Vite static build. |

- **Landing page** styles live in `src/css/index.css` (plain CSS; includes an example of [native CSS nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)). Edit that file directly.
- **Comic template** styles are in `src/rarebit/css/style.css`.

---

## Deployment

The repo is set up to deploy the **`src`** directory to [Neocities](https://neocities.org) on push to `main`:

1. In the repo: **Settings → Secrets and variables → Actions** add `NEOCITIES_API_TOKEN`.
2. Push to `main`. The workflow installs deps, runs `npm run build` (minifies landing CSS in CI), then deploys `src/`.

To deploy elsewhere, upload the contents of `src/` after running `npm run build` in an environment where `CI` is set (so CSS is minified), or skip build and ship the unminified CSS.

---

## Customization

- **Landing page:** Edit `src/index.html` and `src/css/index.css`. Theme variables are in `:root` (e.g. `--color-highlight`, `--font-display`).
- **Comic:** Edit `src/rarebit/js/comic_settings.js` for page count, paths, and `pgData` (titles, alt text, author notes). Replace images in `src/rarebit/img/` and adjust `src/rarebit/css/style.css` as needed.

---

## Browser support

- The landing page uses modern CSS (custom properties, `:focus-visible`, `prefers-reduced-motion`, and [native nesting](https://caniuse.com/css-nesting) in `index.css). Supported in current Chrome, Firefox, Safari, and Edge.
- The comic template is vanilla JS and works in any browser that supports the APIs it uses (e.g. `querySelector`, `history`).

---

## License

ISC. See [LICENSE](LICENSE).

---

## Credits

Rarebit was made by **[diana](https://dianasroom.org)** from a concept by **[dannarchy](https://dannarchy.com)**. [Support the project (Ko-fi / Patreon)](https://rarebit.neocities.org).
