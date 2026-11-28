# Prodlinea

The public marketing site for Prodlinea, a product studio.

The site is one static page, plus a not-found page. It is plain HTML, CSS and JavaScript, with no server and no third-party scripts. Outfit is self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).

## Local preview

Open the site through a local server from the repository root:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080/](http://localhost:8080/).

## Deployment

The site is deployed to GitHub Pages by [`.github/workflows/pages.yml`](.github/workflows/pages.yml). The workflow runs on every push to `main`. It does not need a build tool. `scripts/prepare_pages.py` copies the site into `_site`, applies the base path, and writes absolute Open Graph and canonical URLs when it knows the public address.

After this is merged:

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

Until a custom domain is connected, this repository is published at `https://ladykay-tech.github.io/Prodlinea/`.

`_site/` is generated during the workflow and is listed in `.gitignore`.

### Base path and a custom domain

`basePath` in `js/config.js` is the publishing prefix. Leave it as `""`.

| How the site is published | Base path used |
| --- | --- |
| Local preview | Domain root (`""`) |
| GitHub project site, no `CNAME` | The path GitHub reports, for example `/Prodlinea` |
| `basePath` set to a prefix such as `/preview` | That prefix, for a host GitHub does not describe |
| A `CNAME` file is present | Domain root, whatever `basePath` says |

The custom domain is not confirmed, so do not add a `CNAME` yet. When it is, add one file named `CNAME` at the repository root, containing only the hostname:

```text
www.example.com
```

The next deploy copies that file and publishes every URL at the domain root. No other change is required. Do not also edit `basePath`.

## Where to change things

| What | Where |
| --- | --- |
| Page copy | `index.html` and `404.html` |
| Colours | The palette at the top of `css/styles.css` |
| Contact email, booking link, speed figure, social links | `js/config.js` |
| Publishing path | `basePath` in `js/config.js`, or a `CNAME` file for a custom domain |
| Logos | `assets/logo/` |

### Contact, booking and social links

All of these live in `js/config.js`. Leave them empty until the real values exist. Do not invent an email address, a booking link, a speed figure, or a social URL.

| Value | Empty behaviour |
| --- | --- |
| `bookingUrl` | **Book a discovery call** and **Pitch us your startup** fall through to the email, then to the contact section |
| `contactEmail` | When `bookingUrl` is empty and this is a valid address, those links become `mailto` links and the address is shown. While it is empty, the contact section says “Email details coming soon.” |
| `speedFigure` | **TODO.** Founder-approved speed figure. The public line has no number until this is set |
| `xUrl` | The X link is hidden |
| `linkedinUrl` | The footer says “LinkedIn coming soon” |

### Colours

Use only these values:

| Name | Hex |
| --- | --- |
| Prodlinea Green | `#0F3D2E` |
| Off-white | `#F1EDE4` |
| Sage Grey | `#9AA6A0` |
| Ink | `#16181B` |
| Tagline grey (secondary text on off-white) | `#5A5F64` |

The page background is Ink. The hero statement sits on black (`#000000`); that black is not used anywhere else. Deep green and off-white are accents. Sage Grey is muted text on ink, black and green. It is too light for body text on off-white. Tagline grey `#5A5F64` is the secondary text colour when type sits on off-white.

### Logos

The files in `assets/logo/` are the official lock-ups. Use them as supplied. Do not redraw, recolour, stretch or flatten the fold gradient. Do not add a shadow, outline or rotation.

| File | Use |
| --- | --- |
| `prodlinea-horizontal-full-colour.svg` | Horizontal lock-up for an off-white background. At least 120px wide. |
| `prodlinea-horizontal-reversed-green.svg` | Horizontal lock-up on a deep green ground. Its field is green, so it is not used in the ink header. At least 120px wide. |
| `prodlinea-stacked-tagline-full-colour.svg` | Stacked lock-up for an off-white background, only at 200px wide or more. |
| `prodlinea-stacked-tagline-reversed-green.svg` | Stacked lock-up on a deep green ground, only at 200px wide or more. |
| `prodlinea-mark-full-colour.svg` | Mark for light backgrounds. |
| `prodlinea-mark-reversed-green.svg` | Mark on deep green. Favicon, and a small green tile in the header and footer. The supplied files do not include an off-white-on-ink mark. |

Below 200px, the stacked lock-up’s tagline is too small. Do not shrink the hero lock-up under that width. The favicon PNGs and `assets/og.png` are rasterisations of these SVG files for browsers and link previews. If a lock-up file is replaced, regenerate those images from the new SVG. Do not redraw them.

Clear space is already built into each file. Keep that space around the logo.

### Type

Headings and body text use Outfit, with this fallback stack:

```css
font-family: "Outfit", "Inter", system-ui, sans-serif;
```

The name in prose is always written “Prodlinea”: one word, capital P.

## TODOs

- Set `contactEmail` and `bookingUrl` in `js/config.js` when they are confirmed.
- Set `speedFigure` only when the Founder approves a figure. Do not invent one.
- Set `xUrl` and `linkedinUrl` only when the profiles exist.
- When a custom domain is confirmed, add a `CNAME` file and nothing else. Do not add it before then.
- After the first merge, set GitHub Pages to deploy from GitHub Actions.
