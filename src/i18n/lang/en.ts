import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Posts",
    collections: "Collections",
    tags: "Tags",
    about: "About",
    archives: "Archives",
    search: "Search",
  },
  post: {
    publishedAt: "Published",
    updatedAt: "Updated",
    readingTime: "{{minutes}} min read",
    wordCount: "{{words}} words",
    toc: "On this page",
    seriesLabel: "Series",
    seriesProgress: "Part {{current}} of {{total}}",
    copyCode: "Copy",
    copiedCode: "Copied",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    backToTop: "Back to top",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous Post",
    nextPost: "Next Post",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    tagline: "Computer Science Student at Beijing Forestry University",
    bio: "Turning systems labs, multimodal paper readings, and engineering practice into structured notes worth revisiting.",
    socialLinks: "Links",
    collectionsTitle: "Learning Series",
    collectionsViewAll: "All series",
    featured: "Featured Notes",
    recentPosts: "Recent Posts",
    allPosts: "Browse all posts",
    statsPosts: "Posts",
    statsCollections: "Series",
    statsTags: "Tags",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Built with Astro.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "All articles tagged with",

    tagsTitle: "Tags",
    tagsDesc: "Browse notes by technical topic and keyword.",

    postsTitle: "Posts",
    postsDesc: "All lab notes, paper reviews, and engineering articles.",

    collectionsTitle: "Collections",
    collectionsDesc:
      "Structured series across computer systems, networking labs, and paper reading.",
    collectionCount: "{{count}} posts",

    archivesTitle: "Archives",
    archivesDesc: "Chronological timeline of all published notes.",

    searchTitle: "Search",
    searchDesc: "Full-text search across all articles and notes.",
    popularTags: "Quick filter by tag",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "This page seems to have wandered off.",
    goHome: "Back to home",
  },
} satisfies UIStrings;
