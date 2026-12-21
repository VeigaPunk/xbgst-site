# xbgst · Grok-native godspeed

Polished static hub for the Grok Build / xbreed stack: judge, specialists, livepatch, and Sekhmet L3 swarm.

## Live

- **GitHub Pages:** https://veigapunk.github.io/xbgst-site/
- **Source:** https://github.com/VeigaPunk/xbgst-site

## Surface

Single static surface — no build step:

| Path | Purpose |
| --- | --- |
| `index.html` + `style.css` + `app.js` | The hub (served by GitHub Pages and Vercel-ready); `app.js` is the mobile menu |
| `fonts/` | Self-hosted Space Grotesk and IBM Plex Mono subsets with their OFL licences |
| `icon.svg` / `apple-touch-icon.png` / `icon-192.png` / `icon-512.png` / `site.webmanifest` | Favicon, touch + PWA icons, manifest |
| `og-card.png` / `og-card.svg` | Social card (PNG rendered from the SVG source) |
| `sitemap.xml` / `robots.txt` | Crawl metadata |

## Local preview

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

Check the markup with `npx html-validate index.html`.

## Deploy

- **GitHub Pages** — push to `main`; `.github/workflows/pages.yml` uploads the repo root as the Pages artifact.
- **Vercel** — import the repo as a static project (no build command); `vercel.json` applies security headers.

A strict Content-Security-Policy is sent twice: by `vercel.json`, and by a `<meta>` tag in `index.html` because GitHub Pages cannot set headers. Change both together. Inline scripts, inline styles and third-party assets are blocked.

After editing `style.css` or `app.js`, bump its `?v=` in `index.html`; after editing the page, update `lastmod` in `sitemap.xml`.

## Fonts

The subsets hold printable ASCII and the symbols the page uses, about 25 KB in total. To add a character, extend the set in `fonts/build.py`, run `uv run fonts/build.py`, and give the changed file a new name, because Vercel serves fonts as immutable. "Plex" is a reserved font name, so the Plex Mono subset is called "xbgst Mono".

## Stack map

- Host specialists: **16** concurrent (`max_concurrent` / `GROK_SUBAGENTS_MAX_CONCURRENT`)
- L3 sekhmet: **64** jobs (`XBRD_SPARK_JOBS=64`, `sekhmet swarm -j 64`)
