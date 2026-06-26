# internal-html-js-template

A vanilla HTML/CSS/JavaScript prototype template for the CNN Design & Product team. Built to run on CNN's internal static directory with **no build step, no Node.js, and no deployment pipeline**.

## Getting started

```bash
# Clone the template
git clone git@github.com:cnn-design/internal-html-js-template.git my-prototype

# Open directly in browser — no install needed
open index.html
```

That's it. No `npm install`. No `npm run dev`.

## File structure

```
internal-html-js-template/
├── index.html              ← Start here. Edit this.
├── public/
│   └── placeholder.svg     ← Static assets (images, icons)
├── src/
│   ├── app.js              ← Main entry point. Wires data to UI.
│   ├── components/
│   │   └── ui.js           ← Reusable UI component helpers
│   ├── data/
│   │   └── content.js      ← Mock content / JSON data
│   └── styles/
│       ├── tokens.css      ← Design tokens (colors, spacing, type)
│       └── global.css      ← Base styles and utility classes
├── docs/
│   ├── prd.md
│   ├── tasks.md
│   ├── architecture.md
│   └── tech-spec.md
├── .cursor/
│   └── rules.md            ← Cursor AI rules for this template
├── .gitignore
└── README.md
```

## How to build a prototype

1. Update `src/data/content.js` with your mock content
2. Edit `src/styles/tokens.css` if you need additional tokens
3. Build UI in `index.html` and `src/components/ui.js`
4. Wire everything together in `src/app.js`

## Uploading to the internal directory

Once ready, copy your prototype folder into your team's directory:

```
/engagement/
├── app/
├── ctv/
├── your-prototype/     ← drop it here
│   ├── index.html
│   ├── public/
│   └── src/
```

## Important constraints

| ✅ Supported | ❌ Not supported |
|---|---|
| Vanilla JS | React / Next.js / Vue |
| CSS animations | External API calls |
| Local JSON data | Node.js / npm |
| GSAP (via script tag) | Google Fonts |
| SVG / inline assets | Build tools (Webpack, Vite) |

## Design tokens

All colors, spacing, and typography are defined in `src/styles/tokens.css` using CSS custom properties that mirror the Vossi design token package. Always use tokens — never hardcode values.

## Team

CNN Design & Product
