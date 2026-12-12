import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://opao.today",
    title: "Raven 的博客",
    description: "Raven 的个人博客，记录技术、逆向与日常折腾。",
    author: "Raven",
    profile: "https://github.com/Melody-Raven",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
    comments: {
      provider: "giscus",
      repo: "Melody-Raven/OpaoGuard",
      repoId: "R_kgDOVnVCWg",
      category: "Announcements",
      categoryId: "DIC_kwDOVnVCWs4DKrRb",
      mapping: "pathname",
      strict: false,
      reactionsEnabled: true,
      inputPosition: "top",
      lang: "zh-CN",
    },
  },
  socials: [
    { name: "github", url: "https://github.com/Melody-Raven" },
  ],
  shareLinks: [],
});
