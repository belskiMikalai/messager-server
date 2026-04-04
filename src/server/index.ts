import uWS from "uWebSockets.js";
import { messageService } from "../services/message.service";
import { userService } from "../services/user.service";
import { trackAbortion } from "./middleware/abortion-traker";
import { handleApiErrors } from "./middleware/error";
import { UnatuorizedError } from "./middleware/error.models";
import { wsApp } from "./server";
import { createResponseMessage } from "./ws-message/generator";
import { parseMessageBuffer } from "./ws-message/parser";
import { authenticate } from "./middleware/auth.guard";

export async function createWebSocketServer(): Promise<void> {
  const systemUser = await userService.findOneByName("System");

  wsApp.ws("/ws", {
    compression: uWS.SHARED_COMPRESSOR,
    maxPayloadLength: 16 * 1024 * 1024,
    idleTimeout: 60,
    async upgrade(res, req, context) {
      const url = req.getUrl();
      const secWebSocketKey = req.getHeader("sec-websocket-key");
      const secWebSocketProtocol = req.getHeader("sec-websocket-protocol");
      const secWebSocketExtensions = req.getHeader("sec-websocket-extensions");
      trackAbortion(res);

      const isAuth = await authenticate(res, req);

      if (res.aborted) return;

      if (!isAuth) {
        handleApiErrors(res, new UnatuorizedError());
        return;
      }

      res.cork(() => {
        /* This immediately calls open handler, you must not use res after this call */
        res.upgrade(
          { url: url },
          /* Use our copies here */
          secWebSocketKey,
          secWebSocketProtocol,
          secWebSocketExtensions,
          context,
        );
      });
    },
    open: (ws) => {
      ws.subscribe("broadcast");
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

      const ok = wsApp.publish("broadcast", JSON.stringify(wsMessage), false);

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
