---
title: Static Assets
---

# Static Assets

Mocket serves static files through `App::static_assets`. The `oboard/mocket/static_file` package provides a filesystem-backed provider.

## Usage

```moonbit
async fn main {
  let app = @mocket.App()

  app.static_assets("/assets", @static_file.new("./public"))
  app.get("/", _ => "Hello, Mocket!")

  app.listen(":4000")
}
```

Requests under `/assets` are resolved by the provider against `./public`. For example, `/assets/logo.jpg` reads `./public/logo.jpg`.

The built-in provider probes these index names by default: `index.html`, `index.htm`, `index.txt`, `index.md`, `index.json`, `index.xml`, `index.xhtml`, `default.html`, `default.htm`, `home.html`, and `home.htm`.

Set `fallthrough=true` to continue to later middleware or routes when no asset matches:

```moonbit
app.static_assets(
  "/",
  @static_file.new("./public", fallthrough=true),
)
app.get("/", _ => "Hello, Mocket!")
```

With `fallthrough=false`, which is the default, a missing asset returns `404 Not Found`, and a request whose method is not `GET` or `HEAD` returns `405 Method Not Allowed`.

## Custom provider

Implement `ServeStaticProvider` when assets come from memory, a database, or another source:

```moonbit
pub(open) trait ServeStaticProvider {
  async fn get_meta(Self, id : StringView) -> StaticAssetMeta?
  async fn get_contents(Self, id : StringView) -> &Responder
  fn get_type(Self, ext : String) -> String?
  fn get_encodings(Self) -> Map[String, String]
  fn get_index_names(Self) -> Array[String]
  fn get_fallthrough(Self) -> Bool
}
```

Asset IDs passed to the provider are normalized absolute paths rooted at the mount point. They start with `/` and cannot contain `..` segments that escape the provider root.
