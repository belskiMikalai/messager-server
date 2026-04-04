import uWS from "uWebSockets.js";
import { wsApp } from "./server";
import { messageService } from "../services/message.service";
import { userService } from "../services/user.service";
import { createResponseMessage } from "./ws-message/generator";
import { parseMessageBuffer } from "./ws-message/parser";
import { chatService } from "../services/chat.service";

export async function createWebSocketServer() {
  const systemUser = await userService.createOne({
    name: "System",
    password: "admin",
    email: "admin@mail.com",
  });
  const broadcast = await chatService.createOne("broadcast", systemUser);

  const wsBroadcastChat = wsApp.ws("/ws", {
    compression: uWS.SHARED_COMPRESSOR,
    maxPayloadLength: 16 * 1024 * 1024,
    idleTimeout: 60,
    open: (ws) => {
      ws.subscribe(broadcast.name);
    },
    async message(ws, message, isBinary) {
      const parsedMessage = parseMessageBuffer(message);

      if (!parsedMessage) return;

      const created = await messageService.createOne(
        parsedMessage.payload,
        systemUser,
      );

      const wsMessage = createResponseMessage(
        parsedMessage.id,
        created.content,
      );

      const ok = wsApp.publish(
        broadcast.name,
        JSON.stringify(wsMessage),
        false,
      );

      console.log("message", ok);
    },
    drain(ws) {
      console.log("WS BACKPRESSURE", ws.getBufferedAmount());
    },
    close(ws, code, message) {
      console.log("WS closed");
    },
  });

  wsApp.any("/*", (res, req) => {
    res.end("Nothing to see here");
  });

  const PORT = Number(process.env.PORT) || 9001;

  wsApp.listen(PORT, (token) => {
    if (token) {
      console.log("Listening to port " + PORT);
    } else {
      console.log("Failed to listen to port " + PORT);
    }
  });
}
