# xbgst · Grok-native godspeed

Polished static hub for the Grok Build / xbreed stack: judge, specialists, livepatch, and Sekhmet L3 swarm.

## Live

- **GitHub Pages:** https://veigapunk.github.io/xbgst-site/
- **Source:** https://github.com/VeigaPunk/xbgst-site

## Surface

Single static surface — no build step:

| Path | Purpose |
| --- | --- |
| `index.html` + `style.css` | The hub (served by GitHub Pages and Vercel-ready) |
| `icon.svg` / `apple-touch-icon.png` / `icon-192.png` / `icon-512.png` / `site.webmanifest` | Favicon, touch + PWA icons, manifest |
| `og-card.png` / `og-card.svg` | Social card (PNG rendered from the SVG source) |
| `sitemap.xml` / `robots.txt` | Crawl metadata |

## Local preview

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

## Deploy

- **GitHub Pages** — push to `main`; `.github/workflows/pages.yml` uploads the repo root as the Pages artifact.
- **Vercel** — import the repo as a static project (no build command); `vercel.json` applies security headers.

## Stack map

- Host specialists: **16** concurrent (`max_concurrent` / `GROK_SUBAGENTS_MAX_CONCURRENT`)
- L3 sekhmet: **64** jobs (`XBRD_SPARK_JOBS=64`, `sekhmet swarm -j 64`)
