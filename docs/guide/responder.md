---
title: Responder
---

# Responder

Responder is Mocket's unified response protocol. Route handlers and middleware return an object that implements `Responder`. The runtime uses it to populate `HttpResponse` headers and status, and to serialize the body.

The examples on this page assume `using @mocket {type HttpResponse}` so `HttpResponse` and status constructors such as `OK` and `BadRequest` are in scope.

## Responder trait

```moonbit
pub(open) trait Responder {
  fn options(Self, res : HttpResponse) -> Unit
  async fn output(Self, writer : &@io.Writer) -> Unit
}
```

Common return values:

- Text: `String` or `StringView`.
- JSON: `Json`, an object's `.to_json()`, or `HttpResponse::json(...)`.
- Binary: `Bytes`.
- HTML: `@mocket.html(showable)`.
- Full response: `HttpResponse(StatusCode, ...)`, or `.to_responder()` when an explicit responder reference is needed.

## Custom responder

Implement `Responder` for your own type to control headers and serialization, such as a CSV response:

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

## Usage examples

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
