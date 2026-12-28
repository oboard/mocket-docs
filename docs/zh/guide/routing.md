---
title: 路由
---

# 路由

Mocket 的路由系统将传入的 HTTP 请求映射到处理器函数。它提供类似 Express.js 的 API，并针对静态路由和动态路由做了性能优化。

## 基础路由

### HTTP 方法

使用 HTTP 方法函数注册路由：

```moonbit
let app = @mocket.App()

app.get("/", _event => "GET request")
app.post("/users", _event => ({ "message": "User created" } : Json))
app.put("/users/:id", _event => "User updated")
app.delete("/users/:id", _event => "User deleted")
```

常用方法包括 `get`、`post`、`put`、`patch`、`delete`、`head`、`options`、`trace` 和 `connect`。

还提供扩展的 HTTP 与 WebDAV 方法：`acl`、`bind`、`checkin`、`checkout`、`copy`、`label`、`link`、`lock`、`merge`、`mkactivity`、`mkcalendar`、`mkcol`、`mkredirectref`、`mkworkspace`、`move_`、`orderpatch`、`pri`、`propfind`、`proppatch`、`query`、`rebind`、`report`、`search`、`unbind`、`uncheckout`、`unlink`、`unlock`、`update`、`updateredirectref` 和 `version_control`。

需要按字符串注册方法时，使用 `on(method, path, handler)`。

### 捕获所有方法的路由

使用 `all()` 处理任意 HTTP 方法：

```moonbit
app.all("/api/**", _event => "API endpoint")
```

## 路由模式

### 静态路由

静态路由匹配精确路径：

```moonbit
app.get("/about", handler)
app.get("/contact", handler)
app.get("/api/status", handler)
```

### 动态路由

动态路由使用路径参数和通配符。

#### 路径参数

使用 `:parameter` 捕获一个路径段：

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

#### 通配符

使用 `*` 匹配一个路径段：

```moonbit
app.get("/files/*", event => {
  let file_path = event.params.get("_").unwrap_or("").to_owned()
  "File path: " + file_path
})
```

使用 `**` 匹配路径的剩余部分：

```moonbit
app.get("/static/**", event => {
  let file_path = event.params.get("_").unwrap_or("").to_owned()
  "File path: " + file_path
})
```

## 路由匹配

### 匹配优先级

对于同一个 HTTP 方法，静态路由会先于动态路由检查。动态路由按注册顺序检查：

```moonbit
app.get("/users/admin", _event => "Admin user")
app.get("/users/:id", _event => "Regular user")
```

对于 `/users/admin`，第一个路由会处理该请求。

## 路由组

将相关路由放在同一个前缀下：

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

## 进阶模式

### 多个路径参数

```moonbit
app.get("/api/:version/users/:id/posts/:post_id", event => {
  let version = event.params.get("version").unwrap_or("v1").to_owned()
  let id = event.params.get("id").unwrap_or("unknown").to_owned()
  let post_id = event.params.get("post_id").unwrap_or("unknown").to_owned()
  ({ "version": version, "id": id, "post_id": post_id } : Json)
})
```
