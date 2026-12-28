---
title: Middleware
---

# Middleware

Middleware functions have access to the request object (`req`), the response object (`res`), and the next middleware function in the application's request-response cycle.

## Overview

Mocket uses an onion model for middleware execution. A request passes through the middleware layers in registration order until it reaches the route handler, then the response returns through those layers.

Middleware can:

- Execute code before or after the handler.
- Read or modify the request and response objects.
- End the request-response cycle without calling the next middleware.
- Call the next middleware in the stack.

## Usage

Register middleware with `use_middleware` on an application instance:

```moonbit
let app = @mocket.App()

// Global middleware
app.use_middleware(my_middleware)

// Path-specific middleware
app.use_middleware(my_middleware, base_path="/api")
```

## Writing middleware

A middleware function takes a `MocketEvent` and a next function, and returns a value that implements `Responder`:

```moonbit
pub async fn my_middleware(
  event : @mocket.MocketEvent,
  next : @mocket.MiddlewareNext,
) -> &@mocket.Responder {
  // Pre-processing
  println("Request received: " + event.req.url)

  // Call the next middleware or handler
  let result = next()

  // Post-processing
  println("Response sent")

  result
}
```

### Example: logger middleware

```moonbit
pub async fn logger_middleware(
  event : @mocket.MocketEvent,
  next : @mocket.MiddlewareNext,
) -> &@mocket.Responder {
  let start_time = @env.now()
  let res = next()
  let duration = @env.now() - start_time
  println("\{event.req.http_method} \{event.req.url} - \{duration}ms")
  res
}
```

### Example: authentication middleware

Middleware can return a response early and stop the chain:

```moonbit
using @mocket {type HttpResponse}

pub async fn auth_middleware(
  event : @mocket.MocketEvent,
  next : @mocket.MiddlewareNext,
) -> &@mocket.Responder {
  match event.req.headers.get("Authorization") {
    Some(token) => {
      if validate_token(token) {
        next()
      } else {
        @mocket.HttpResponse(Unauthorized)
        .json({ "error": "Invalid token" })
        .to_responder()
      }
    }
    None =>
      @mocket.HttpResponse(Unauthorized)
      .json({ "error": "Unauthorized" })
      .to_responder()
  }
}
```

## Built-in middleware

Mocket includes CORS middleware. See [CORS](./cors.md) for configuration and preflight behavior.
