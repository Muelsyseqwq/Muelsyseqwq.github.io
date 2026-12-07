import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://muelsyseqwq.github.io/",
    title: "Muelsyse",
    description:
      "Personal technical blog by Muelsyse — notes on computer systems, networking labs, and multimodal learning.",
    author: "Muelsyse",
    profile: "https://github.com/Muelsyseqwq",
    ogImage: "site-og.png",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Muelsyseqwq/Muelsyseqwq.github.io/edit/main/",
    },
    search: "pagefind",
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/Muelsyseqwq",
      linkTitle: "Muelsyse on GitHub",
    },
    {
      name: "mail",
      url: "mailto:yanghaotian.bjfu@gmail.com",
      linkTitle: "Send an email to Muelsyse",
    },
    {
      name: "rss",
      url: "/rss.xml",
      linkTitle: "Subscribe via RSS",
    },
  ],
  shareLinks: [],
});
