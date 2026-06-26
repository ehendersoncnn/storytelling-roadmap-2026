// =============================================================================
// ui.js — Reusable UI component helpers
// Pure vanilla JS. No framework needed.
// =============================================================================

const UI = {

  // Render an article card
  card: ({ headline, byline, timestamp, section }) => `
    <article class="card">
      <span class="section-label">${section}</span>
      <h3>${headline}</h3>
      <p class="byline">${byline} · ${timestamp}</p>
    </article>
  `,

  // Render a button
  button: ({ label, variant = 'primary', onClick = '' }) => `
    <button class="btn btn-${variant}" onclick="${onClick}">
      ${label}
    </button>
  `,

  // Render a simple nav bar
  nav: ({ title }) => `
    <nav class="site-nav">
      <div class="container flex items-center justify-between py-8">
        <span class="nav-logo">${title}</span>
        <span class="nav-tag">Prototype</span>
      </div>
    </nav>
  `,

  // Mount a list of components into a container element
  mount: (selector, html) => {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
  },

  // Append to a container
  append: (selector, html) => {
    const el = document.querySelector(selector);
    if (el) el.insertAdjacentHTML('beforeend', html);
  },
};
