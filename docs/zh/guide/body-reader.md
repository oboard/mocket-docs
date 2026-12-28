---
title: 请求体读取
---

# 请求体读取

Body Reader 是 Mocket 统一的请求体协议。路由处理器和中间件通过 `HttpRequest::body()` 读取请求体，并将其反序列化为指定类型。请求体只能被消费一次。

## BodyReader trait

```moonbit
pub(open) trait BodyReader {
  async fn from_request(req : HttpRequest) -> Self
}
```

内置的请求体读取类型包括：

- 文本：`String`。
- JSON：`Json`。
- 二进制：`Bytes`、`Array[Byte]` 或 `FixedArray[Byte]`。
- 多部分表单：`FormData`。

## 自定义请求体读取器

为自己的类型实现 `BodyReader`，可以控制反序列化方式。下面以 CSV 请求体为例：

```moonbit
using @mocket {type HttpResponse}

struct Csv(String)

impl @mocket.BodyReader for Csv with fn from_request(req) -> Csv {
  let text : String = req.body()
  Csv(text)
}

app.post("/upload", event => {
  let csv : Csv = event.req.body() catch { _ => Csv("") }
  HttpResponse(OK).body(csv.0)
})
```

## 多部分表单数据

将 `multipart/form-data` 请求读取为 `FormData`：

```moonbit
using @mocket {type FormData, type HttpResponse}

app.post("/upload", event => {
  let form : FormData = event.body()
  if form.get("file") is Some(file) {
    let content =
      $|filename: \{file.filename.unwrap_or("Unknown")}
      $|content_type: \{file.content_type.unwrap_or("Unknown")}
      $|size: \{file.data.length()} bytes
    HttpResponse(OK).body(content)
  } else {
    HttpResponse(BadRequest).body("missing file field")
  }
})
```

当请求不是 `multipart/form-data`，或者缺少 boundary、boundary 无效时，`FormData` 会抛出错误。
