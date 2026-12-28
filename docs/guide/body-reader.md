---
title: Body Reader
---

# Body Reader

Body Reader is Mocket's unified request body protocol. Route handlers and middleware read the request body through `HttpRequest::body()`, which deserializes the body into the requested type. The request body can be consumed once.

## BodyReader trait

```moonbit
pub(open) trait BodyReader {
  async fn from_request(req : HttpRequest) -> Self
}
```

Built-in body readers include:

- Text: `String`.
- JSON: `Json`.
- Binary: `Bytes`, `Array[Byte]`, or `FixedArray[Byte]`.
- Multipart forms: `FormData`.

## Custom body reader

Implement `BodyReader` for your own type to control deserialization, such as a CSV body:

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

## Multipart form data

Read a `multipart/form-data` request into `FormData`:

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

`FormData` raises when the request is not `multipart/form-data` or its boundary is missing or invalid.
