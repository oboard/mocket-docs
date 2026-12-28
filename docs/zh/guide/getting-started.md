---
title: 快速开始
---

# 快速开始

[![版本](https://img.shields.io/badge/dynamic/json?url=https%3A//mooncakes.io/api/v0/manifest/oboard/mocket&query=%24.latest_version&label=mooncakes&color=yellow)](https://mooncakes.io/docs/oboard/mocket)

Mocket 是面向 MoonBit 的 Web 框架。

## 快速开始

在项目中添加 Mocket：

```bash
moon add oboard/mocket
```

创建应用并注册路由：

```moonbit
async fn main {
  let app = @mocket.App()
  app.get("/", _ => "Hello, Mocket!")
  app.group("/api", group => {
    group.get("/status", _ => ({ "status": "ok" } : Json))
  })
  app.listen(":4000")
}
```

访问 `http://localhost:4000`。

## 后端

Mocket 支持 `js`、`wasm` 和 `native` 目标。可在 Visual Studio Code 中通过 **MoonBit: Select Backend** 切换后端，运行示例时也可以传入 `--target`。`examples/route` 项目支持这三个目标。

### JavaScript 后端

```bash
moon run examples/route --target js
```

### WebAssembly 后端

```bash
moon run examples/route --target wasm
```

### 原生后端

```bash
moon run examples/route --target native
```

Mocket 的首选目标是 native。

::: tip 提示
`App::serve(port~)` 仍保留用于兼容，但已弃用。新代码应使用 `app.listen(address)`，例如 `app.listen(":4000")`。
:::
