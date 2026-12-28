---
title: WebSocket
---

# WebSocket

Mocket 支持 WebSocket 连接，可用于构建实时应用。

## 用法

使用 `app.ws` 注册 WebSocket 路由：

```moonbit
async fn main {
  let app = @mocket.App()
  app.ws("/ws", event => {
    match event {
      Open(peer) => println("WS open: " + peer.to_string())
      Message(peer, msg) =>
        match msg {
          Text(s) => {
            println("WS message: " + s)
            peer.text(s)
          }
          Binary(bytes) => {
            println("WS binary: " + bytes.length().to_string() + " bytes")
            peer.binary(bytes)
          }
          Ping => {
            println("WS ping")
            peer.pong()
          }
        }
      Close(peer) => println("WS close: " + peer.to_string())
    }
  })
  println("WebSocket echo server listening on ws://localhost:8080/ws")
  app.listen(":8080")
}
```

## WebSocket 事件

处理器接收一个 `WebSocketEvent` 值：

- `Open(WebSocketPeer)`：建立了新连接。
- `Message(WebSocketPeer, WebSocketAggregatedMessage)`：收到消息。消息类型为 `Text`、`Binary` 或 `Ping`。
- `Close(WebSocketPeer)`：连接关闭。

## WebSocketPeer

`WebSocketPeer` 表示一个已连接的客户端。

### 方法

- `peer.text(message)`：向客户端发送文本消息。
- `peer.binary(message)`：向客户端发送二进制消息。
- `peer.pong()`：发送 pong 响应。
- `peer.subscribe(channel)`：将客户端订阅到发布/订阅频道。
- `peer.unsubscribe(channel)`：取消客户端对频道的订阅。
- `@mocket.WebSocketPeer::publish(channel, message)`：向频道的所有订阅者发布文本消息。

## 发布/订阅示例

使用内置的发布/订阅机制向多个客户端广播消息：

```moonbit
app.ws("/chat", event => {
  match event {
    Open(peer) => {
      peer.subscribe("chat_room")
      @mocket.WebSocketPeer::publish("chat_room", "User joined")
    }
    Message(peer, msg) => {
      match msg {
        Text(msg) =>
          @mocket.WebSocketPeer::publish("chat_room", msg)
        _ => ()
      }
    }
    Close(peer) => {
      peer.unsubscribe("chat_room")
    }
  }
})
```
