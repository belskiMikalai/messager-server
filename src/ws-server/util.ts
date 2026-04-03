import { isWebSocketPayload } from "../utils/type-guards";
import { WebSocketPayload } from "./server.models";

export function parseMessageBuffer(
  message: ArrayBuffer,
): WebSocketPayload | undefined {
  try {
    const decoder = new TextDecoder("utf-8");
    const jsonString = decoder.decode(message);
    const parsedMessage = JSON.parse(jsonString);

    if (isWebSocketPayload(parsedMessage)) {
      return parsedMessage;
    }
  } catch {
    return;
  }
}
