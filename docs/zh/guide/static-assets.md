---
title: 静态资源
---

# 静态资源

Mocket 通过 `App::static_assets` 提供静态文件服务。`oboard/mocket/static_file` 包提供基于文件系统的资源提供器。

## 用法

```moonbit
async fn main {
  let app = @mocket.App()

  app.static_assets("/assets", @static_file.new("./public"))
  app.get("/", _ => "Hello, Mocket!")

  app.listen(":4000")
}
```

`/assets` 下的请求由提供器解析到 `./public`。例如，`/assets/logo.jpg` 读取 `./public/logo.jpg`。

内置提供器默认按以下顺序探测索引文件名：`index.html`、`index.htm`、`index.txt`、`index.md`、`index.json`、`index.xml`、`index.xhtml`、`default.html`、`default.htm`、`home.html` 和 `home.htm`。

设置 `fallthrough=true` 后，没有匹配到资源时会继续执行后续中间件或路由：

```moonbit
app.static_assets(
  "/",
  @static_file.new("./public", fallthrough=true),
)
app.get("/", _ => "Hello, Mocket!")
```

`fallthrough` 默认为 `false`。此时资源不存在会返回 `404 Not Found`，方法不是 `GET` 或 `HEAD` 的请求会返回 `405 Method Not Allowed`。

## 自定义提供器

当资源来自内存、数据库或其他来源时，实现 `ServeStaticProvider`：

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

传给提供器的资源 ID 是以挂载点为根、经过规范化的绝对路径。它们以 `/` 开头，不会包含能跳出提供器根目录的 `..` 路径段。
