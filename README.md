# Prodlinea

The public marketing site for Prodlinea, a product studio.

The site is one static page, plus a not-found page. It is plain HTML, CSS and JavaScript, with no server and no third-party scripts. Outfit is self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).

## Local preview

Asset paths are root-relative, so open the site through a local server from the repository root:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080/](http://localhost:8080/).

## Deployment

The site is deployed to GitHub Pages by [`.github/workflows/pages.yml`](.github/workflows/pages.yml). The workflow runs on every push to `main`. It does not need a build tool. `scripts/prepare_pages.py` copies the site into `_site` and, when GitHub reports a project-site subpath, prefixes that subpath onto root-relative URLs. It also writes absolute Open Graph and canonical URLs from the Pages address.

After this is merged:

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

For this repository the project site will be served at `https://ladykay-tech.github.io/Prodlinea/`. Do not add a `CNAME` file. The custom domain is not confirmed.

`_site/` is generated during the workflow and is listed in `.gitignore`.

## Where to change things

| What | Where |
| --- | --- |
| Page copy | `index.html` and `404.html` |
| Colours | The palette at the top of `css/styles.css` |
| Contact email | `contactEmail` in `js/config.js` |
| Logos | `assets/logo/` |

### Contact email

`js/config.js` holds a single value, `contactEmail`. It is intentionally empty.

**TODO:** replace that empty string with the confirmed Prodlinea contact address. Do not invent one. Until it is a valid address, the contact section says the address has not been confirmed yet. When it is set, the page shows the address and a `mailto` link.

### Colours

Use only these values:

| Name | Hex |
| --- | --- |
| Prodlinea Green | `#0F3D2E` |
| Off-white | `#F1EDE4` |
| Sage Grey | `#9AA6A0` |
| Ink | `#16181B` |
| Tagline grey (secondary text on off-white) | `#5A5F64` |

Sage Grey is for the fold, for rules, and for short labels on green or ink. It is too light for body text on off-white. Secondary text on off-white uses the tagline grey.

### Logos

The files in `assets/logo/` are the official lock-ups. Use them as supplied. Do not redraw, recolour, stretch or flatten the fold gradient. Do not add a shadow, outline or rotation.

| File | Use |
| --- | --- |
| `prodlinea-horizontal-full-colour.svg` | Header, on the off-white bar. At least 120px wide. |
| `prodlinea-horizontal-reversed-green.svg` | Same lock-up for a deep green background. |
| `prodlinea-stacked-tagline-full-colour.svg` | Primary stacked lock-up for an off-white background, only at 200px wide or more. |
| `prodlinea-stacked-tagline-reversed-green.svg` | Primary stacked lock-up on deep green. Used in the hero, at 240px on small screens and 300px on large screens. |
| `prodlinea-mark-full-colour.svg` | Mark for light backgrounds. |
| `prodlinea-mark-reversed-green.svg` | Mark on deep green. Used for the favicon. |

Below 200px, the stacked lock-up’s tagline is too small. Do not shrink the hero lock-up under that width. The favicon PNGs and `assets/og.png` are rasterisations of these SVG files for browsers and link previews. If a lock-up file is replaced, regenerate those images from the new SVG. Do not redraw them.

Clear space is already built into each file. Keep that space around the logo.

### Type

Headings and body text use Outfit, with this fallback stack:

```css
font-family: "Outfit", "Inter", system-ui, sans-serif;
```

The name in prose is always written “Prodlinea”: one word, capital P.

## TODOs

- Set `contactEmail` in `js/config.js` when the address is confirmed.
- Do not add a `CNAME` until a custom domain is confirmed.
- After the first merge, set GitHub Pages to deploy from GitHub Actions.
