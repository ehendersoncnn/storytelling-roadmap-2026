# Cursor rules — internal-html-js-template

## Project context

This is a **vanilla HTML/CSS/JavaScript** prototype template for the CNN Design & Product team. It is designed to run on CNN's internal static directory without a build step, Node.js server, or deployment pipeline.

## Stack

- Plain HTML (`index.html`)
- CSS with design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- Vanilla JavaScript (`src/app.js`, `src/components/ui.js`)
- Mock JSON data (`src/data/content.js`)

## Hard constraints — do not violate

- **No npm, no build step, no bundler.** Files must run by opening `index.html` in a browser.
- **No React, Vue, or any JS framework.** Vanilla JS only.
- **No external API calls.** Use mock data in `src/data/content.js`.
- **No `next/`, `import`, or ES module syntax** unless the user explicitly targets a modern browser and confirms module support in the internal directory.
- **No Google Fonts or external CDN font calls.** Use system fonts via `--font-sans` token.

## What is allowed

- GSAP via a `<script>` CDN tag for advanced animation (confirm with team first)
- Inline SVG for icons and illustrations
- CSS animations and transitions
- `fetch()` against local JSON files in `src/data/`
- `localStorage` for ephemeral prototype state

## Editing guidelines

- Keep content separate from UI — data lives in `src/data/content.js`, rendering in `src/components/ui.js`
- Use design tokens from `src/styles/tokens.css` for all colors, spacing, and typography — never hardcode values
- Update `docs/` when structure or behavior changes meaningfully

## Documentation

Always read `docs/` before implementing features. Keep `prd.md`, `tasks.md`, `architecture.md`, and `tech-spec.md` truthful as the prototype evolves.

## Product & Design Guidelines

- Prioritize clean, minimal, editorial UI
- Strong typography and spacing
- Design for clarity over visual complexity
- Follow CNN design system conventions

## AI Collaboration

- Always read `docs/` before implementing features
- Follow `docs/tasks.md` step-by-step
- Ask for clarification if requirements are unclear
