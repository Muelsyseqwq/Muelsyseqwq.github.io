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
    wordCount: "~{{words}} words",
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
    editPage: "Edit on GitHub",
    previousPost: "Previous Post",
    nextPost: "Next Post",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    tagline: "Beijing Forestry University",
    bio: "Personal notes, systems labs, paper readings, and things worth remembering.",
    socialLinks: "Social Links",
    collectionsTitle: "Collections",
    collectionsViewAll: "View all",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
    statsPosts: "posts",
    statsCollections: "series",
    statsTags: "tags",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "All articles tagged with",

    tagsTitle: "Tags",
    tagsDesc: "Browse posts by technical topic, course, and keyword.",

    postsTitle: "Posts",
    postsDesc: "All lab notes, paper reviews, and engineering articles.",

    collectionsTitle: "Collections",
    collectionsDesc:
      "Explore posts grouped into structured learning series and research topics.",
    collectionCount: "{{count}} posts",

    archivesTitle: "Archives",
    archivesDesc: "Chronological timeline of all published posts.",

    searchTitle: "Search",
    searchDesc: "Full-text search across all articles and notes (/ or Ctrl+K).",
    popularTags: "Browse by tag",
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
    message: "Page Not Found",
    goHome: "Back to home",
  },
} satisfies UIStrings;
