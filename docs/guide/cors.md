---
title: CORS
---

# CORS

Mocket provides Cross-Origin Resource Sharing (CORS) middleware in the `oboard/mocket/cors` package.

## Usage

Enable CORS for all routes with the default settings:

```moonbit
let app = @mocket.App()
app.use_middleware(@cors.handle_cors())
```

Or configure specific CORS options:

```moonbit
app.use_middleware(
  @cors.handle_cors(
    origin="https://example.com",
    methods="GET, POST",
    allow_headers="Content-Type, Authorization",
  ),
)
```

## Configuration

`handle_cors` accepts these optional arguments:

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `origin` | `String` | `"*"` | Value for `Access-Control-Allow-Origin`. |
| `methods` | `String` | `"*"` | Value for `Access-Control-Allow-Methods`. |
| `allow_headers` | `String` | `"*"` | Value for `Access-Control-Allow-Headers`. |
| `expose_headers` | `String` | `"*"` | Value for `Access-Control-Expose-Headers` on normal responses. |
| `credentials` | `Bool` | `false` | Sets `Access-Control-Allow-Credentials: true`. |
| `max_age` | `Int32` | `86400` | Value for `Access-Control-Max-Age` in seconds. |

When `credentials=true` and `origin="*"`, Mocket reflects the request's `Origin` header instead of sending `*`.

## Preflight requests

Mocket treats a request as a CORS preflight when it is an `OPTIONS` request with both an `Origin` header and an `Access-Control-Request-Method` header.

- For a preflight request, the middleware adds the CORS headers and returns an empty `200 OK` response without calling the next handler.
- For other requests, it adds the CORS headers and calls the next middleware or handler.
