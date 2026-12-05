import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://muelsyseqwq.github.io/",
    title: "Muelsyse",
    description:
      "Muelsyse 的个人技术博客 — 记录操作系统、计算机网络实验与多模态学习论文精读。",
    author: "Muelsyse",
    profile: "https://github.com/Muelsyseqwq",
    ogImage: "site-og.png",
    lang: "zh-CN",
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
      linkTitle: "GitHub (@Muelsyseqwq)",
    },
    {
      name: "mail",
      url: "mailto:yanghaotian.bjfu@gmail.com",
      linkTitle: "发送邮件至 yanghaotian.bjfu@gmail.com",
    },
    {
      name: "rss",
      url: "/rss.xml",
      linkTitle: "RSS 订阅更新",
    },
  ],
  shareLinks: [],
});
