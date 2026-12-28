---
title: 响应器
---

# 响应器

Responder 是 Mocket 统一的响应协议。路由处理器和中间件返回实现了 `Responder` 的对象，运行时据此填充 `HttpResponse` 的响应头和状态码，并序列化响应体。

本页示例假设已经使用 `using @mocket {type HttpResponse}`，因此可以直接使用 `HttpResponse` 以及 `OK`、`BadRequest` 等状态构造器。

## Responder trait

```moonbit
pub(open) trait Responder {
  fn options(Self, res : HttpResponse) -> Unit
  async fn output(Self, writer : &@io.Writer) -> Unit
}
```

常见返回值：

- 文本：`String` 或 `StringView`。
- JSON：`Json`、对象的 `.to_json()`，或 `HttpResponse::json(...)`。
- 二进制：`Bytes`。
- HTML：`@mocket.html(showable)`。
- 完整响应：`HttpResponse(StatusCode, ...)`；需要显式响应器引用时使用 `.to_responder()`。

## 自定义响应器

为自己的类型实现 `Responder`，可以控制响应头和序列化方式。下面是一个 CSV 响应：

```moonbit
struct Csv(String)

impl @mocket.Responder for Csv with fn options(_, res) -> Unit {
  res.headers["Content-Type"] = "text/csv; charset=utf-8"
}

impl @mocket.Responder for Csv with fn output(self, writer) {
  writer.write(self.0)
}

@mocket.HttpResponse(OK).body(Csv("a,b,c\n1,2,3"))
```

## 用法示例

```moonbit
// Text response
app.get("/", _event => "⚡️ Tadaa!")

// JSON request
// curl --location 'localhost:4000/json' \
// --header 'Content-Type: application/json' \
// --data '{
//     "name": "oboard",
//     "age": 21
// }'
app.post("/json", event => {
  try {
    let payload : Json = event.req.json()
    guard payload is Object(obj) else {
      return HttpResponse(BadRequest).body("Invalid JSON")
    }
    guard obj.get("name") is Some(String(name)) else {
      return HttpResponse(BadRequest).body("Invalid JSON")
    }
    guard obj.get("age") is Some(Number(age, ..)) else {
      return HttpResponse(BadRequest).body("Invalid JSON")
    }
    "Hello, \{name}. You are \{age.to_int()} years old."
  } catch {
    _ => return HttpResponse(BadRequest).body("Invalid JSON")
  }
})

// Echo server
app.post("/echo", event => {
  let body : Bytes = event.req.body()
  body
})

// HTML response
app.get("/html", _ => {
  HttpResponse(OK).body(@mocket.html("<h1>Hello</h1>"))
})
```
