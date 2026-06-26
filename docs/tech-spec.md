# Technical Specification

## Stack

| Layer | Technology |
| ----- | ---------- |
| Markup | HTML5 |
| Styling | CSS3 with custom properties (design tokens) |
| Scripting | Vanilla JavaScript (ES6+) |
| Animation | CSS transitions / GSAP (optional, via CDN script tag) |
| Data | Local JS variables / JSON files |

## Scripts load order

Scripts must be loaded in this order in `index.html`:

1. `src/data/content.js` — data first
2. `src/components/ui.js` — components second
3. `src/app.js` — app entry point last

## Browser support

Target modern evergreen browsers (Chrome, Firefox, Safari, Edge). No IE11 support required.

## Local development

No install needed. Just open `index.html`:

```bash
open index.html
# or drag index.html into your browser
```

For live reload during development, use VS Code Live Server extension or any static server:

```bash
npx serve .
```

## Conventions

- All colors, spacing, and typography via CSS custom properties in `tokens.css`
- Content separated from UI — data in `src/data/`, rendering in `src/components/`
- Component functions in `ui.js` return HTML strings, mounted via `UI.mount()` or `UI.append()`
- No global state beyond `CONTENT` and `UI` objects

## Adding animation

To add GSAP for advanced motion, add before the closing `</body>` tag in `index.html`:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
```

Note: confirm CDN access is available on the internal network before using.

## Uploading to internal directory

Copy the entire prototype folder (not just `index.html`) to the correct team path:

```
/[team]/[prototype-name]/
├── index.html
├── public/
└── src/
```

---

*Update this file when the stack or conventions change.*
