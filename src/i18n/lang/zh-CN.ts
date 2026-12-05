import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "文章",
    collections: "专栏",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    readingTime: "{{minutes}} 分钟阅读",
    wordCount: "约 {{words}} 字",
    toc: "本文目录",
    seriesLabel: "所属专栏",
    seriesProgress: "第 {{current}} / {{total}} 篇",
    copyCode: "复制",
    copiedCode: "已复制",
    sharePostIntro: "分享本文：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享本文",
    tagLabel: "标签",
    backToTop: "回到顶部",
    goBack: "返回上一页",
    editPage: "在 GitHub 上编辑此页",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    tagline: "北京林业大学 · 计算机方向在读",
    bio: "把操作系统与计算机网络实验、多模态学习与特征压缩论文精读整理成结构化的笔记，留住真正值得反复翻看的思考。",
    socialLinks: "联系与订阅",
    collectionsTitle: "专题专栏",
    collectionsViewAll: "查看全部专栏",
    featured: "精选长文",
    recentPosts: "近期更新",
    allPosts: "浏览全部文章",
    statsPosts: "篇文章",
    statsCollections: "个专栏",
    statsTags: "个标签",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "记录思考与实践",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含标签",

    tagsTitle: "标签索引",
    tagsDesc: "按技术主题、课程代号与研究关键词检索笔记。",

    postsTitle: "全部文章",
    postsDesc: "涵盖系统编程实验、论文阅读笔记与工程实践记录。",

    collectionsTitle: "专题专栏",
    collectionsDesc: "按课程实验与研究专题整理的系统化学习脉络。",
    collectionCount: "共 {{count}} 篇",

    archivesTitle: "时间归档",
    archivesDesc: "按年份与月份回溯所有已发布的笔记。",

    searchTitle: "站内搜索",
    searchDesc:
      "全文检索所有文章标题、正文与技术关键词（快捷键 / 或 Ctrl+K）。",
    popularTags: "按热门标签快速浏览",
  },
  a11y: {
    skipToContent: "跳转到正文",
    openMenu: "打开导航菜单",
    closeMenu: "关闭导航菜单",
    toggleTheme: "切换浅色/深色主题",
    searchPlaceholder: "搜索文章标题、关键词或概念……",
    noResults: "未找到匹配的文章",
    goToPreviousPage: "前往上一页",
    goToNextPage: "前往下一页",
  },
  notFound: {
    title: "404 页面未找到",
    message: "这页笔记似乎走丢了",
    goHome: "返回首页",
  },
} satisfies UIStrings;
