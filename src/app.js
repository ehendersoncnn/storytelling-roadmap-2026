// =============================================================================
// app.js — Main entry point
// Wires content data to UI components. Start building here.
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {

  // Render nav
  UI.mount('#app', UI.nav({ title: CONTENT.meta.title }));

  // Render main content area
  UI.append('#app', `<main class="container py-16"></main>`);

  // Render article cards from mock data
  const cards = CONTENT.articles
    .map(article => UI.card(article))
    .join('');

  UI.mount('main', `
    <div class="prototype-header mt-4">
      <h1>${CONTENT.meta.title}</h1>
      <p>${CONTENT.meta.description}</p>
    </div>
    <div class="card-grid mt-8">
      ${cards}
    </div>
  `);

});
