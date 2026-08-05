# xbgst · Grok-native godspeed

Polished hub for the Grok Build / xbreed stack: judge, specialists, livepatch, and Sekhmet L3 swarm.

## Live

- **GitHub Pages:** https://veigapunk.github.io/xbgst-site/
- **Source:** https://github.com/VeigaPunk/xbgst-site

## Surfaces

| Path | Purpose |
| --- | --- |
| `index.html` + `style.css` | Static hub (GitHub Pages) |
| `src/` | React / TanStack Start app (Vercel-ready) |

## Local (React app)

```bash
npm install
npm run dev      # 0.0.0.0:8080
npm run build
npm run typecheck
```

## Deploy

- **GitHub Pages** — push to `main`; static files at repo root are served automatically.
- **Vercel** — import this repo (or `vercel --prod` with a linked project). Build uses Nitro `vercel` preset via `npm run build`.

## Stack map

- Host specialists: **16** concurrent (`max_concurrent` / `GROK_SUBAGENTS_MAX_CONCURRENT`)
- L3 sekhmet: **64** jobs (`XBRD_SPARK_JOBS=64`, `sekhmet swarm -j 64`)
