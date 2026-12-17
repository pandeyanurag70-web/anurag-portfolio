# Anurag Pandey — Portfolio (HTML · CSS · JS)

Pure static site. No build step, no Node, no framework.

```
site/
├── index.html          ← page structure
├── css/style.css       ← all styling (holographic dark theme)
├── js/data.js          ← ALL content: projects, creatives, timeline, tools, experiments
├── js/main.js          ← rendering, animations, horizontal scroll, modals, tool sphere
└── assets/             ← images, résumé PDF, favicon
```

## Put it live on GitHub Pages
1. Create a new GitHub repository (e.g. `anurag-portfolio`).
2. Upload **everything inside this `site` folder** (not the folder itself) to the repo root — `index.html` must be at the top level.
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. In 1–2 minutes it's live at `https://<username>.github.io/anurag-portfolio/`.

## Editing content
- Text of projects, archive creatives, timeline, tools → `js/data.js`.
- New creative: drop the image in `assets/img/...` and add one object to `creatives` in `js/data.js`.
- Contact form opens the visitor's email app (mailto) — works without any backend.

## Libraries (loaded from CDN)
GSAP 3.12 + ScrollTrigger, Lenis 1.1. Fonts: Clash Display + Satoshi (Fontshare), JetBrains Mono + Instrument Serif (Google Fonts).
If a CDN fails, the site still shows all content — only the animations are skipped.
