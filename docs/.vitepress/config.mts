import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

const hostname = "https://mocket.oboard.fun";
const docsRepository = "https://github.com/oboard/mocket-docs";
const mocketRepository = "https://github.com/oboard/mocket";
const version = "0.10.2";

const enSidebar = [
  { text: "🚀 Getting Started", link: "/guide/getting-started" },
  { text: "🚦 Routing", link: "/guide/routing" },
  { text: "📡 Responder", link: "/guide/responder" },
  { text: "📝 Body Reader", link: "/guide/body-reader" },
  { text: "🧩 Middleware", link: "/guide/middleware" },
  { text: "🍪 Cookie", link: "/guide/cookie" },
  { text: "🛡️ CORS", link: "/guide/cors" },
  { text: "📁 Static Assets", link: "/guide/static-assets" },
  { text: "⚡ WebSocket", link: "/guide/websocket" },
];

const zhSidebar = [
  { text: "🚀 快速开始", link: "/zh/guide/getting-started" },
  { text: "🚦 路由", link: "/zh/guide/routing" },
  { text: "📡 响应器", link: "/zh/guide/responder" },
  { text: "📝 请求体读取", link: "/zh/guide/body-reader" },
  { text: "🧩 中间件", link: "/zh/guide/middleware" },
  { text: "🍪 Cookie", link: "/zh/guide/cookie" },
  { text: "🛡️ CORS", link: "/zh/guide/cors" },
  { text: "📁 静态资源", link: "/zh/guide/static-assets" },
  { text: "⚡ WebSocket", link: "/zh/guide/websocket" },
];

function pageUrl(relativePath: string): string {
  if (relativePath === "index") return "/";
  if (relativePath === "zh/index") return "/zh/";
  return `/${relativePath}.html`;
}

export default withMermaid(
  defineConfig({
    title: "Mocket - MoonBit Web Framework",
    description: "A multi-target HTTP server framework for MoonBit.",
    hostname,
    cleanUrls: false,

    head: [["link", { rel: "icon", href: "/logo.jpg" }]],

    sitemap: {
      hostname,
    },

    transformHead({ pageData }) {
      const normalized = pageData.relativePath.replace(/\\/g, "/").replace(/\.md$/, "");
      const isChinese = normalized === "zh" || normalized.startsWith("zh/");
      const englishRelative =
        normalized === "zh" ? "index" : isChinese ? normalized.slice(3) : normalized;
      const chineseRelative =
        englishRelative === "index" ? "zh/index" : `zh/${englishRelative}`;
      const canonical = `${hostname}${pageUrl(normalized)}`;

      return [
        ["link", { rel: "canonical", href: canonical }],
        [
          "link",
          {
            rel: "alternate",
            hreflang: "en-US",
            href: `${hostname}${pageUrl(englishRelative)}`,
          },
        ],
        [
          "link",
          {
            rel: "alternate",
            hreflang: "zh-CN",
            href: `${hostname}${pageUrl(chineseRelative)}`,
          },
        ],
        [
          "link",
          {
            rel: "alternate",
            hreflang: "x-default",
            href: `${hostname}${pageUrl(englishRelative)}`,
          },
        ],
      ];
    },

    themeConfig: {
      logo: "/logo.jpg",
      socialLinks: [
        { icon: "github", link: mocketRepository },
        {
          icon: "qq",
          link: "https://qm.qq.com/q/VtXeEDJcAg",
          ariaLabel: "QQ群 949886784",
        },
      ],
      search: {
        provider: "local",
      },
      editLink: {
        pattern: `${docsRepository}/edit/main/docs/:path`,
      },
    },

    locales: {
      root: {
        label: "English",
        lang: "en-US",
        themeConfig: {
          nav: [
            { text: "Home", link: "/" },
            { text: "Guide", link: "/guide/getting-started" },
            {
              text: "Version",
              items: [
                {
                  text: `${version} (latest)`,
                  link: `${mocketRepository}/releases`,
                },
              ],
            },
          ],
          sidebar: {
            "/guide/": enSidebar,
          },
          footer: {
            message: "Released under the Apache 2.0 License.",
            copyright: "Copyright © 2025 oboard",
          },
        },
      },

      zh: {
        label: "简体中文",
        lang: "zh-CN",
        link: "/zh/",
        themeConfig: {
          nav: [
            { text: "首页", link: "/zh/" },
            { text: "指南", link: "/zh/guide/getting-started" },
            {
              text: "版本",
              items: [
                {
                  text: `${version}（最新）`,
                  link: `${mocketRepository}/releases`,
                },
              ],
            },
          ],
          sidebar: {
            "/zh/guide/": zhSidebar,
          },
          footer: {
            message: "基于 Apache 2.0 许可证发布。",
            copyright: "Copyright © 2025 oboard",
          },
          editLink: {
            pattern: `${docsRepository}/edit/main/docs/:path`,
            text: "编辑此页",
          },
          docFooter: {
            prev: "上一页",
            next: "下一页",
          },
          outlineTitle: "本页目录",
          returnToTopLabel: "返回顶部",
          sidebarMenuLabel: "菜单",
          darkModeSwitchLabel: "外观",
          lightModeSwitchTitle: "切换到浅色模式",
          darkModeSwitchTitle: "切换到深色模式",
          langMenuLabel: "切换语言",
          skipToContentLabel: "跳转到正文",
          notFound: {
            title: "页面不存在",
            quote: "可以返回首页，或从指南中继续查找。",
            linkLabel: "返回首页",
            linkText: "返回首页",
          },
          search: {
            provider: "local",
            options: {
              translations: {
                button: {
                  buttonText: "搜索文档",
                  buttonAriaLabel: "搜索文档",
                },
                modal: {
                  displayDetails: "显示详细列表",
                  resetButtonTitle: "重置搜索",
                  backButtonTitle: "关闭搜索",
                  noResultsText: "没有找到结果：",
                  footer: {
                    selectText: "选择",
                    selectKeyAriaLabel: "回车",
                    navigateText: "切换",
                    navigateUpKeyAriaLabel: "向上",
                    navigateDownKeyAriaLabel: "向下",
                    closeText: "关闭",
                    closeKeyAriaLabel: "Esc",
                  },
                },
              },
            },
          },
        },
      },
    },

    // Mermaid configuration
    mermaid: {
      theme: "default",
    },

    // Shiki configuration for syntax highlighting
    markdown: {
      theme: {
        light: "github-light",
        dark: "dracula",
      },
      languages: [import("./moonbit.tmLanguage.json") as any],
    },
  })
);
