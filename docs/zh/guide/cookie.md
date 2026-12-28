---
title: Cookie
---

# Cookie

Mocket 提供在处理器中读取和写入 Cookie 的方法。

## 用法

### 设置 Cookie

使用 `res.set_cookie` 设置 `@http.Cookie`：

```moonbit
app.get("/login", event => {
  event.res.set_cookie(
    @http.Cookie(
      "session_id",
      "12345",
      path="/",
      max_age=3600L,
      secure=true,
      http_only=true,
      extensions=["SameSite=Lax"],
    ),
  )
  "Logged in"
})
```

其中 `@http` 是 `moonbitlang/async/http` 包。

### 读取 Cookie

使用 `req.get_cookie` 从请求中读取 Cookie：

```moonbit
app.get("/dashboard", event => {
  match event.req.get_cookie("session_id") {
    Some(cookie) => "Session ID: " + cookie.value
    None => "Not logged in"
  }
})
```

### 删除 Cookie

使用 `res.delete_cookie` 让 Cookie 过期：

```moonbit
app.get("/logout", event => {
  event.res.delete_cookie("session_id")
  "Logged out"
})
```

## API 参考

### `HttpResponse::set_cookie`

```moonbit
pub fn set_cookie(
  self : HttpResponse,
  cookie : @http.Cookie,
) -> Unit
```

### `HttpRequest::get_cookie`

```moonbit
pub fn get_cookie(self : HttpRequest, name : String) -> @http.Cookie?
```

请求包含该 Cookie 时返回 `Some(cookie)`，否则返回 `None`。

### `@http.Cookie`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `String` | Cookie 名称。 |
| `value` | `String` | Cookie 值。 |
| `path` | `String?` | `Path` 属性值。 |
| `expires_raw` | `String?` | `Expires` 属性的原始值。 |
| `max_age` | `Int64?` | 有效时间，单位为秒。 |
| `domain` | `String?` | `Domain` 属性值。 |
| `secure` | `Bool` | 是否带有 `Secure` 属性。 |
| `http_only` | `Bool` | 是否带有 `HttpOnly` 属性。 |
| `extensions` | `Array[String]` | 其他属性，例如 `SameSite=Lax`。 |

创建 Cookie 时可以传入可选属性：

```moonbit
@http.Cookie(
  "session_id",
  "12345",
  path="/",
  max_age=3600L,
  secure=true,
  http_only=true,
  extensions=["SameSite=Lax"],
)
```

`SameSite` 通过 `extensions` 传入，Cookie 构造函数没有单独的 `same_site` 参数。`get_cookie` 解析出的请求 Cookie 包含客户端发送的名称和值。
