import { Server } from "socket.io";
import { Server as HttpServer } from "http";
import { registerSocketHandlers } from "realtime";

export function createSocketServer(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL },
  });

  io.on("connection", (socket) => {
    console.log(`New client connected: ${socket.id}`);

    registerSocketHandlers(socket);
  });
}

