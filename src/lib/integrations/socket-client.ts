export function subscribeToSocket(url: string, onMessage: (event: MessageEvent) => void) {
  const socket = new WebSocket(url);
  socket.addEventListener("message", onMessage);
  return () => {
    socket.removeEventListener("message", onMessage);
    socket.close();
  };
}
