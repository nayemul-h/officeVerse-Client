let socket;
let scene;

export function connectMovement(gameScene) {
  scene = gameScene;
  socket = new WebSocket("ws://localhost:8080/ws/movement");

  socket.onmessage = (e) => {
    console.log("Movement:", e.data);
  };
}

export function sendMovement(x, y) {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(`player:${x}:${y}`);
  }
}
