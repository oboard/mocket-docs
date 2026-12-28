---
title: Cookies
---

# Cookies

Mocket provides methods to read and write cookies in handlers.

## Usage

### Setting cookies

Use `res.set_cookie` with an `@http.Cookie` value:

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

`@http` is the `moonbitlang/async/http` package.

### Getting cookies

Use `req.get_cookie` to retrieve a cookie from the request:

```moonbit
app.get("/dashboard", event => {
  match event.req.get_cookie("session_id") {
    Some(cookie) => "Session ID: " + cookie.value
    None => "Not logged in"
  }
})
```

### Deleting cookies

Use `res.delete_cookie` to expire a cookie:

```moonbit
app.get("/logout", event => {
  event.res.delete_cookie("session_id")
  "Logged out"
})
```

## API reference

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

Returns `Some(cookie)` when the request contains the cookie, or `None`.

### `@http.Cookie`

| Field | Type | Description |
| --- | --- | --- |
| `name` | `String` | Cookie name. |
| `value` | `String` | Cookie value. |
| `path` | `String?` | Value of the `Path` attribute. |
| `expires_raw` | `String?` | Raw value of the `Expires` attribute. |
| `max_age` | `Int64?` | Lifetime in seconds. |
| `domain` | `String?` | Value of the `Domain` attribute. |
| `secure` | `Bool` | Whether the cookie has the `Secure` attribute. |
| `http_only` | `Bool` | Whether the cookie has the `HttpOnly` attribute. |
| `extensions` | `Array[String]` | Additional attributes such as `SameSite=Lax`. |

Create a cookie with optional attributes:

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

`SameSite` is supplied through `extensions`; the cookie constructor has no separate `same_site` argument. Request cookies parsed by `get_cookie` contain the name and value sent by the client.
