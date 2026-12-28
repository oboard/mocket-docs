---
title: CORS
---

# CORS

Mocket 在 `oboard/mocket/cors` 包中提供跨源资源共享（CORS）中间件。

## 用法

使用默认配置为所有路由启用 CORS：

```moonbit
let app = @mocket.App()
app.use_middleware(@cors.handle_cors())
```

也可以指定 CORS 选项：

```moonbit
app.use_middleware(
  @cors.handle_cors(
    origin="https://example.com",
    methods="GET, POST",
    allow_headers="Content-Type, Authorization",
  ),
)
```

## 配置

`handle_cors` 接受以下可选参数：

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `origin` | `String` | `"*"` | `Access-Control-Allow-Origin` 响应头的值。 |
| `methods` | `String` | `"*"` | `Access-Control-Allow-Methods` 响应头的值。 |
| `allow_headers` | `String` | `"*"` | `Access-Control-Allow-Headers` 响应头的值。 |
| `expose_headers` | `String` | `"*"` | 普通响应中 `Access-Control-Expose-Headers` 的值。 |
| `credentials` | `Bool` | `false` | 设置为 `true` 时发送 `Access-Control-Allow-Credentials: true`。 |
| `max_age` | `Int32` | `86400` | `Access-Control-Max-Age` 的值，单位为秒。 |

当 `credentials=true` 且 `origin="*"` 时，Mocket 会回显请求的 `Origin` 响应头，而不是发送 `*`。

## 预检请求

当请求同时满足以下条件时，Mocket 将其视为 CORS 预检请求：方法是 `OPTIONS`，并且包含 `Origin` 和 `Access-Control-Request-Method` 请求头。

- 对于预检请求，中间件添加 CORS 响应头并返回空的 `200 OK` 响应，不调用下一个处理器。
- 对于其他请求，中间件添加 CORS 响应头并调用下一个中间件或处理器。
