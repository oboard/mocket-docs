---
title: Getting Started
---

# Getting Started

[![Version](https://img.shields.io/badge/dynamic/json?url=https%3A//mooncakes.io/api/v0/manifest/oboard/mocket&query=%24.latest_version&label=mooncakes&color=yellow)](https://mooncakes.io/docs/oboard/mocket)

Mocket is a web framework for MoonBit.

## Quick start

Add Mocket to your project:

```bash
moon add oboard/mocket
```

Create an application and register a route:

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

Visit `http://localhost:4000`.

## Backends

Mocket supports the `js`, `wasm`, and `native` targets. Set the backend in Visual Studio Code with **MoonBit: Select Backend**, or pass `--target` when running an example. The `examples/route` project supports all three targets.

### JavaScript backend

```bash
moon run examples/route --target js
```

### WebAssembly backend

```bash
moon run examples/route --target wasm
```

### Native backend

```bash
moon run examples/route --target native
```

The native target is Mocket's preferred target.

::: tip
`App::serve(port~)` remains available for compatibility, but it is deprecated. New code should use `app.listen(address)`, such as `app.listen(":4000")`.
:::
