# Huddle01 Landing

Static landing page for Huddle01 — web3 video meetings.
Visual style preserved from the original Next.js export; behavior reimplemented as a single static `index.html` so it can be served from any host (GitHub Pages included).

## Features

- Sticky pill navbar with dropdowns: **Use**, **Build**, **Learn**, **About**
- Hero section with **Create Meeting** / **Join Meeting** CTAs
- Error modal that prompts users to install the desktop app when clicking Join / Create / Launch
- Keyboard accessible (Esc closes the modal, Tab navigates)
- Responsive down to ~360 px

## Run locally

Any static server works. With Node.js installed:

```bash
npx serve -p 3000
```

Then open <http://localhost:3000>.

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Settings → Pages → Source: `Deploy from a branch`
3. Branch: `main` / root → Save
4. Site goes live at `https://USERNAME.github.io/REPO/`

## Files

- `index.html` — main page with navbar, hero, footer, modal
- `clouds.png`, `small-bg.png` — background imagery
- `meeting.png`, `logo.png`, `long-logo.png`, `share.svg` — assets
- `_next/` — original chunked CSS/JS from the Next.js export (kept for reference, not referenced by `index.html`)
