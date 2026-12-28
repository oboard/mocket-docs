---
title: WebSocket
---

# WebSocket

Mocket supports WebSocket connections for real-time applications.

## Usage

Register a WebSocket route with `app.ws`:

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

## WebSocket events

The handler receives a `WebSocketEvent` value:

- `Open(WebSocketPeer)`: A new connection is established.
- `Message(WebSocketPeer, WebSocketAggregatedMessage)`: A message arrives. The message is `Text`, `Binary`, or `Ping`.
- `Close(WebSocketPeer)`: The connection closes.

## WebSocketPeer

`WebSocketPeer` represents a connected client.

### Methods

- `peer.text(message)`: Sends a text message to the client.
- `peer.binary(message)`: Sends a binary message to the client.
- `peer.pong()`: Sends a pong response.
- `peer.subscribe(channel)`: Subscribes the client to a pub/sub channel.
- `peer.unsubscribe(channel)`: Unsubscribes the client from a channel.
- `@mocket.WebSocketPeer::publish(channel, message)`: Publishes a text message to all subscribers of a channel.

## Pub/sub example

Use the built-in pub/sub mechanism to broadcast messages to multiple clients:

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
