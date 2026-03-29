import { config } from "dotenv";
import { uuid } from "uuidv4";
import uWS from "uWebSockets.js";
import { AppDataSource } from "./data/index";

config();

try {
  await AppDataSource.initialize();
} catch (error) {
  console.log(error);
}
const app = uWS.App({});
app.ws("/ws", {
  compression: uWS.SHARED_COMPRESSOR,
  maxPayloadLength: 16 * 1024 * 1024,
  idleTimeout: 60,
  open: (ws) => {
    const systemMessage = {
      id: uuid(),
      content: `system has joined the chat`,
      sender: "system",
      senderName: "System",
      timestamp: new Date(),
      isRead: true,
    };
    const jsonMessage = JSON.stringify({
      type: "message",
      content: systemMessage,
      timestamp: Date.now(),
    });
    ws.send(jsonMessage);
    console.log("WS connected");
  },
  message(ws, message, isBinary) {
    let ok = ws.send(message, isBinary);
    console.log("message");
  },
  drain(ws) {
    console.log("WS BACKPRESSURE", ws.getBufferedAmount());
  },
  close(ws, code, message) {
    console.log("WS closed");
  },
});

app.any("/*", (res, req) => {
  res.end("Nothing to see here");
});

const PORT = Number(process.env.PORT) || 9001;

app.listen(PORT, (token) => {
  if (token) {
    console.log("Listening to port " + PORT);
  } else {
    console.log("Failed to listen to port " + PORT);
  }
});
