// =============================================================================
// content.js — Mock data / content layer
// Replace with real JSON fetch or inline data as needed.
// Mirrors the pattern of separating content from UI (like lib/content.ts).
// =============================================================================

const CONTENT = {
  meta: {
    title: "Prototype Name",
    description: "Brief description of what this prototype demonstrates.",
    author: "Designer Name",
    team: "Engagement", // app | ctv | events-visuals | storytelling | web
    date: "2026-06-23",
  },

  // Example article data — replace with your mock content
  articles: [
    {
      id: "1",
      headline: "Example Headline One",
      byline: "By Reporter Name",
      timestamp: "2 hours ago",
      section: "Politics",
      image: "public/placeholder.svg",
    },
    {
      id: "2",
      headline: "Example Headline Two",
      byline: "By Reporter Name",
      timestamp: "4 hours ago",
      section: "Business",
      image: "public/placeholder.svg",
    },
    {
      id: "3",
      headline: "Example Headline Three",
      byline: "By Reporter Name",
      timestamp: "6 hours ago",
      section: "World",
      image: "public/placeholder.svg",
    },
  ],

  // Add additional content shapes here as your prototype grows
  // e.g. navigation items, user profiles, search results
};
