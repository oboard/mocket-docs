# Mocket Documentation

English | [简体中文](./README.zh.md)

Source repository for the official [Mocket](https://github.com/oboard/mocket) documentation, built with VitePress.

- [English documentation](https://mocket.oboard.fun/)
- [简体中文文档源码](./docs/zh/index.md)
- [Mocket framework](https://github.com/oboard/mocket)
- [Mooncakes package](https://mooncakes.io/docs/oboard/mocket)

The guides currently track Mocket **0.10.2**.

## Local development

Prerequisite: Node.js 18 or newer.

```bash
# Install dependencies
npm install

# Start the local development server
npm run docs:dev

# Build the static site
npm run docs:build

# Preview the production build
npm run docs:preview
```

The production build is written to `docs/.vitepress/dist`.

## Repository layout

```text
docs/
├─ index.md                  English home page
├─ guide/*.md                English guides
├─ zh/
│  ├─ index.md               Chinese home page
│  └─ guide/*.md             Chinese guides
├─ public/                   Shared static assets
└─ .vitepress/
   ├─ config.mts             Locales, navigation, sidebar, search, SEO
   ├─ moonbit.tmLanguage.json
   └─ theme/                 Shared theme wrapper and styles
```

## Editing documentation

English pages live under `docs/`; their Simplified Chinese translations use the same relative path under `docs/zh/`.

- Keep commands, code blocks, package names, paths, and identifiers identical in both languages.
- Translate headings, explanatory text, link labels, image alternative text, and UI copy.
- Update both locale sidebars in `docs/.vitepress/config.mts` when adding a page.
- Keep the English URL stable at `/guide/...` and use `/zh/guide/...` for Chinese.
- Run `npm run docs:build` and verify the matching English and Chinese pages.

## Configuration

- `docs/.vitepress/config.mts`: locale definitions, navigation, sidebars, local search, canonical URLs, `hreflang`, sitemap, and edit links.
- `docs/.vitepress/theme/index.ts`: extends the default VitePress theme.
- `docs/.vitepress/theme/Layout.vue`: localizes the code-copy button title.
- `docs/.vitepress/theme/style.css`: shared site styling.
- `docs/.vitepress/moonbit.tmLanguage.json`: MoonBit syntax highlighting.

## Links

- [Mocket README](https://github.com/oboard/mocket/blob/main/README.md)
- [Mocket 中文 README](https://github.com/oboard/mocket/blob/main/README.zh.md)
- [Documentation issues](https://github.com/oboard/mocket-docs/issues)
