# Prodlinea

The public marketing site for Prodlinea, a product studio that designs, builds and ships apps and websites.

The site is one static page, plus a not-found page. It is plain HTML, CSS and JavaScript, with no server and no third-party scripts. Headings and body use Prodlinea Text, our own typeface from the Prodlea kit (`assets/fonts/ProdlineaText-Regular.ttf`). Outfit, self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`), fills in the few glyphs Prodlinea Text does not draw yet.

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

The site is served at `https://prodlinea.com/`.

`_site/` is generated during the workflow and is listed in `.gitignore`.

### Base path and the custom domain

`basePath` in `js/config.js` is `/`. The `CNAME` file at the repository root contains `prodlinea.com`. The Pages workflow copies that file into `_site` and checks it before upload, so the published site stays at the domain root. A GitHub project path is not applied.

## Where to change things

| What | Where |
| --- | --- |
| Page copy | `index.html` and `404.html` |
| Colours | The palette at the top of `css/styles.css` |
| Contact email, booking link, social links | `js/config.js` |
| Publishing path | `basePath: "/"` in `js/config.js`, and `CNAME` (`prodlinea.com`) |
| Logos | `assets/logo/` |

### Contact, booking and social links

All of these live in `js/config.js`. Leave them empty until the real values exist. Do not invent an email address, a booking link, or a social URL.

| Value | Empty behaviour |
| --- | --- |
| `bookingUrl` | **Book a Number Review** falls through to `contactEmail`, then to the closing section |
| `contactEmail` | When `bookingUrl` is empty and this is a valid address, **Book a Number Review** becomes a mailto link with the subject "Number Review". Set to `theprodlinea@gmail.com` |
| `xUrl` | Kept for reference. The footer links to X directly |
| `linkedinUrl` | The LinkedIn link is omitted |

### Colours

Use only these values:

| Name | Hex |
| --- | --- |
| Prodlinea Green | `#0F3D2E` |
| Off-white | `#F1EDE4` |
| Sage Grey | `#9AA6A0` |
| Ink | `#16181B` |
| Tagline grey (secondary text on off-white) | `#5A5F64` |

The page background is Off-white. The work section sits on Ink and the closing offer on Prodlinea Green. Buttons are green on off-white, and off-white on green. Sage Grey is muted text on ink and green. It is too light for body text on off-white. Tagline grey `#5A5F64` is the secondary text colour on off-white.

### Logos

The files in `assets/logo/` are the official lock-ups. Use them as supplied. Do not redraw, recolour, stretch or flatten the fold gradient. Do not add a shadow, outline or rotation.

| File | Use |
| --- | --- |
| `prodlinea-horizontal-full-colour.svg` | Horizontal lock-up for an off-white background. At least 120px wide. |
| `prodlinea-horizontal-reversed-green.svg` | Horizontal lock-up whose file includes a green field. |
| `prodlinea-stacked-tagline-full-colour.svg` | Stacked lock-up for an off-white background, only at 200px wide or more. |
| `prodlinea-stacked-tagline-reversed-green.svg` | Stacked lock-up whose file includes a green field. |
| `prodlinea-mark-full-colour.svg` | Mark for light backgrounds. |
| `prodlinea-mark-reversed-green.svg` | Mark on a green field. |
| `logo-horizontal-offwhite.svg` | Nav. Transparent, off-white. Shown at 40px high. |
| `logo-stacked-tagline-offwhite.svg` | Footer. Transparent, off-white, with the product-studio line. Shown at 160px wide. |
| `logo-mark-offwhite.svg` | Transparent off-white mark. |

The page uses `prodlinea-horizontal-full-colour.svg` on off-white in the header and footer. Do not put the green-field SVGs on the green section. Favicons and `assets/og-image.png` are the supplied set.

Clear space is already built into each file. Keep that space around the logo.

### Type

Headings and body text use Prodlinea Text, with this fallback stack:

```css
font-family: "Prodlinea Text", "Outfit", "Inter", system-ui, sans-serif;
```

Prodlinea Text has one weight, so hierarchy comes from size and colour, not bold.

### Proof on the page

Every screen on the page is a real product screen. Shredule's screens come from getshredule.com (`assets/work/shredule/`). Do not add drawn mockups, invented clients, logos, quotes or figures. `index.html` has commented `SLOT` markers where real material goes: a measured Shredule result, Notifriend screens, a Reinmath case once the redesign exists and the client agrees, a Hairpily case, and a client logo strip and quotes from named clients who agree.

The name in prose is always written “Prodlinea”: one word, capital P.

## TODOs

- Set `bookingUrl` in `js/config.js` if a booking page is added.
- Set `xUrl` and `linkedinUrl` only when the profiles exist.
- After the first merge, set GitHub Pages to deploy from GitHub Actions. The custom domain file is `CNAME` (`prodlinea.com`).
