import uWS from "uWebSockets.js";
import { User } from "../data/entities/user.entity";
import { messageService } from "../services/message.service";
import { userService } from "../services/user.service";
import { trackAbortion } from "./middleware/abortion-traker";
import { authenticate } from "./middleware/auth.guard";
import { handleApiErrors } from "./middleware/error";
import { UnatuorizedError } from "./middleware/error.models";
import { wsApp } from "./server";
import { UserData } from "./server.models";
import { createResponseMessage } from "./ws-message/generator";
import { isAudioType, isWebRtcType, WsMessage } from "./ws-message/models";
import { parseMessageBuffer } from "./ws-message/parser";

export async function createWebSocketServer(): Promise<void> {
  let systemUser: User;
  try {
    systemUser = await userService.findOneByName("System");
  } catch {
    systemUser = await userService.createOne({
      name: "System",
      password: "fwefwef",
      email: "admin@mail.com",
    });
  }

  wsApp.ws<UserData>("/ws", {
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
          { url: url, user: res.user },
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

      const userData = ws.getUserData();

      ws.subscribe(`user-${userData.user.id}`);

      if (userData.user.chats) {
        userData.user.chats.forEach((chat) => {
          ws.subscribe(`chat-${chat.id}`);
        });
      }
    },
    async message(ws, message, isBinary) {
      const parsedMessage = parseMessageBuffer(message);

      if (!parsedMessage) return;

      if (isAudioType(parsedMessage.type)) {
        wsApp.publish(`chat-${parsedMessage.payload.chatId}`, message, false);

        return;
      }

      if (isWebRtcType(parsedMessage.type)) {
        const chooseTopic = (): string => {
          switch (parsedMessage.type) {
            case "CALL_INITIATED":
              return `chat-${parsedMessage.payload.chatId}`;
            case "CALL_ACCEPTED":
            case "CALL_REJECTED":
              return `user-${parsedMessage.payload.targetId as number}`;
            case "OFFER":
            case "ANSWER":
            case "ICE_CANDIDATE":
              return `user-${parsedMessage.payload.targetId as number}`;
          }

          return `chat-${parsedMessage.payload.chatId}`;
        };

        const topic = chooseTopic();
        const ok = wsApp.publish(topic, message, false);

        console.log("message", ok);
        return;
      }
      const created = await messageService.createOne(
        parsedMessage.payload.content,
        systemUser,
        parsedMessage.payload.chatId,
      );

      const wsMessage: WsMessage = {
        content: created.content,
        chatId: created.chat.id,
      };

      const wsMessagePayload = createResponseMessage(
        parsedMessage.id,
        wsMessage,
      );

      const ok = wsApp.publish(
        `chat-${parsedMessage.payload.chatId}`,
        JSON.stringify(wsMessagePayload),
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
