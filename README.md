# Toluwanimi's 23rd Birthday Site 🎁

A single-page, no-framework (HTML/CSS/JS) birthday surprise site.

## Files
- `index.html` — all markup/sections
- `style.css` — all styling (palette, layout, animations)
- `script.js` — all interactivity + editable content

## What to edit before sharing

| What | Where |
|---|---|
| Secret password | `script.js` → `SECRET_PASSWORD` (top of file) |
| Gallery photos + captions | `script.js` → `galleryPhotos` array |
| 23 reasons | `script.js` → `reasons` array (keep exactly 23 items) |
| Hero background photo | `style.css` → `.hero-bg { background-image: ... }` |
| Password screen background photo | `style.css` → `.password-bg { background-image: ... }` |
| YouTube Music playlist link | `index.html` → `#playlistLink` href |
| Background music file | `index.html` → `<source>` inside `#bgMusic` |
| The letter | `index.html` → inside `.letter-body` |
| Bible verse / blessing text | `index.html` → `#verse` section |

## Running locally
Just open `index.html` in a browser — no build step needed.
For the smoothest experience (some browsers restrict `file://` audio/fonts), serve it locally:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploying
Drag the folder into [Netlify Drop](https://app.netlify.com/drop), or push it to a GitHub repo and import it on [Vercel](https://vercel.com/new) as a static site — no framework configuration required.
