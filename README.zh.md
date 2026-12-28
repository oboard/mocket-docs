# Mocket 文档

[English](./README.md) | 简体中文

[Mocket](https://github.com/oboard/mocket) 官方文档的源码仓库，使用 VitePress 构建。

- [English documentation](https://mocket.oboard.fun/)
- [简体中文文档源码](./docs/zh/index.md)
- [Mocket 框架](https://github.com/oboard/mocket)
- [Mooncakes 包](https://mooncakes.io/docs/oboard/mocket)

当前指南对应 Mocket **0.10.2**。

## 本地开发

环境要求：Node.js 18 或更高版本。

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run docs:dev

# 构建静态站点
npm run docs:build

# 预览生产构建
npm run docs:preview
```

生产构建输出到 `docs/.vitepress/dist`。

## 目录结构

```text
docs/
├─ index.md                  英文首页
├─ guide/*.md                英文指南
├─ zh/
│  ├─ index.md               中文首页
│  └─ guide/*.md             中文指南
├─ public/                   共享静态资源
└─ .vitepress/
   ├─ config.mts             语言、导航、侧栏、搜索与 SEO
   ├─ moonbit.tmLanguage.json
   └─ theme/                 共享主题包装和样式
```

## 编辑文档

英文页面位于 `docs/`，简体中文译文放在 `docs/zh/` 下相同的相对路径。

- 中英文页面中的命令、代码块、包名、路径和标识符保持一致。
- 翻译标题、说明文字、链接文字、图片替代文本和界面文案。
- 新增页面时，同时更新 `docs/.vitepress/config.mts` 中的两个语言侧栏。
- 英文 URL 保持 `/guide/...`，中文使用 `/zh/guide/...`。
- 执行 `npm run docs:build`，并检查对应的中英文页面。

## 配置说明

- `docs/.vitepress/config.mts`：语言定义、导航、侧栏、本地搜索、canonical、`hreflang`、sitemap 和编辑链接。
- `docs/.vitepress/theme/index.ts`：扩展 VitePress 默认主题。
- `docs/.vitepress/theme/Layout.vue`：本地化代码复制按钮提示。
- `docs/.vitepress/theme/style.css`：共享站点样式。
- `docs/.vitepress/moonbit.tmLanguage.json`：MoonBit 语法高亮。

## 相关链接

- [Mocket 英文 README](https://github.com/oboard/mocket/blob/main/README.md)
- [Mocket 中文 README](https://github.com/oboard/mocket/blob/main/README.zh.md)
- [文档问题反馈](https://github.com/oboard/mocket-docs/issues)
