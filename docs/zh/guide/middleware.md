---
title: 中间件
---

# 中间件

中间件函数可以访问请求对象 `req`、响应对象 `res`，以及应用请求-响应周期中的下一个中间件函数。

## 概述

Mocket 使用洋葱模型执行中间件。请求按注册顺序逐层经过中间件，到达路由处理器后再沿原路返回响应。

中间件可以：

- 在处理器之前或之后执行代码。
- 读取或修改请求和响应对象。
- 不调用下一个中间件，提前结束请求-响应周期。
- 调用中间件栈中的下一个函数。

## 用法

在应用实例上使用 `use_middleware` 注册中间件：

```moonbit
let app = @mocket.App()

// Global middleware
app.use_middleware(my_middleware)

// Path-specific middleware
app.use_middleware(my_middleware, base_path="/api")
```

## 编写中间件

中间件函数接收 `MocketEvent` 和 `next` 函数，并返回实现了 `Responder` 的值：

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

### 示例：日志中间件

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

### 示例：认证中间件

中间件可以提前返回响应，终止后续调用：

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

## 内置中间件

Mocket 提供 CORS 中间件。配置和预检请求的处理方式见 [CORS](./cors.md)。
