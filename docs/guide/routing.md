---
title: Routing
---

# Routing

Mocket's routing system maps incoming HTTP requests to handler functions. It provides an Express.js-like API with optimized performance for both static and dynamic routes.

## Basic routing

### HTTP methods

Register routes using HTTP method functions:

```moonbit
let app = @mocket.App()

app.get("/", _event => "GET request")
app.post("/users", _event => ({ "message": "User created" } : Json))
app.put("/users/:id", _event => "User updated")
app.delete("/users/:id", _event => "User deleted")
```

Common methods include `get`, `post`, `put`, `patch`, `delete`, `head`, `options`, `trace`, and `connect`.

Extended HTTP and WebDAV method helpers are also available: `acl`, `bind`, `checkin`, `checkout`, `copy`, `label`, `link`, `lock`, `merge`, `mkactivity`, `mkcalendar`, `mkcol`, `mkredirectref`, `mkworkspace`, `move_`, `orderpatch`, `pri`, `propfind`, `proppatch`, `query`, `rebind`, `report`, `search`, `unbind`, `uncheckout`, `unlink`, `unlock`, `update`, `updateredirectref`, and `version_control`.

Use `on(method, path, handler)` when you need to register a method by string.

### Catch-all routes

Use `all()` to handle any HTTP method:

```moonbit
app.all("/api/**", _event => "API endpoint")
```

## Route patterns

### Static routes

Static routes match exact paths:

```moonbit
app.get("/about", handler)
app.get("/contact", handler)
app.get("/api/status", handler)
```

### Dynamic routes

Dynamic routes use parameters and wildcards.

#### Path parameters

Use `:parameter` to capture a path segment:

```moonbit
app.get("/users/:id", event => {
  let user_id = event.params.get("id").unwrap_or("unknown").to_owned()
  "User ID: " + user_id
})

app.get("/users/:id/posts/:post_id", event => {
  let user_id = event.params.get("id").unwrap_or("unknown").to_owned()
  let post_id = event.params.get("post_id").unwrap_or("unknown").to_owned()
  ({ "user_id": user_id, "post_id": post_id } : Json)
})
```

#### Wildcards

Use `*` to match one path segment:

```moonbit
app.get("/files/*", event => {
  let file_path = event.params.get("_").unwrap_or("").to_owned()
  "File path: " + file_path
})
```

Use `**` to match the rest of a path:

```moonbit
app.get("/static/**", event => {
  let file_path = event.params.get("_").unwrap_or("").to_owned()
  "File path: " + file_path
})
```

## Route matching

### Matching priority

Static routes are checked before dynamic routes for the same HTTP method. Dynamic routes are checked in the order they were registered:

```moonbit
app.get("/users/admin", _event => "Admin user")
app.get("/users/:id", _event => "Regular user")
```

For `/users/admin`, the first route handles the request.

## Route groups

Group related routes with a common prefix:

```moonbit
let app = @mocket.App()

app.group("/api/v1", api => {
  api.get("/users", _ => "List users")
  api.post("/users", _ => "Create user")
  api.get("/users/:id", event => {
    let id = event.params.get("id").unwrap_or("unknown").to_owned()
    "User " + id
  })
})
```

## Advanced patterns

### Multiple parameters

```moonbit
app.get("/api/:version/users/:id/posts/:post_id", event => {
  let version = event.params.get("version").unwrap_or("v1").to_owned()
  let id = event.params.get("id").unwrap_or("unknown").to_owned()
  let post_id = event.params.get("post_id").unwrap_or("unknown").to_owned()
  ({ "version": version, "id": id, "post_id": post_id } : Json)
})
```
