# Architecture

High-level structure of **internal-html-js-template**. Update as the prototype grows.

## Runtime model

- **No framework.** Plain HTML, CSS, and vanilla JavaScript.
- **No build step.** Open `index.html` directly in a browser.
- **No server.** Runs as static files on CNN's internal directory.

## Repository layout

| Path | Role |
| ---- | ---- |
| `index.html` | Entry point and HTML structure |
| `src/app.js` | Main JS — wires data to UI on DOMContentLoaded |
| `src/components/ui.js` | Reusable render functions (card, nav, button, etc.) |
| `src/data/content.js` | Mock content and JSON data |
| `src/styles/tokens.css` | Design tokens (colors, spacing, type) |
| `src/styles/global.css` | Base styles, resets, utility classes |
| `public/` | Static assets — images, SVGs, icons |

## Data flow

```
content.js (data)
    ↓
app.js (orchestration)
    ↓
ui.js (rendering)
    ↓
index.html (mount point)
```

## Constraints

- No external API calls — all data is local
- No ES module imports — scripts loaded via `<script>` tags in order
- No npm dependencies — everything is self-contained

## Scaling approach

- Add new component functions to `src/components/ui.js`
- Add new data shapes to `src/data/content.js`
- Create additional HTML pages for multi-screen prototypes
- Add new CSS files under `src/styles/` for page-specific styles

---

*Keep this file aligned with actual file structure and conventions.*
