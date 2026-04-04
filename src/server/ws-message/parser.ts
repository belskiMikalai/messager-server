import { isWsMessage, WsMessage } from "./models";

export function parseMessageBuffer(
  message: ArrayBuffer,
): WsMessage | undefined {
  try {
    const decoder = new TextDecoder("utf-8");
    const jsonString = decoder.decode(message);
    const parsedMessage = JSON.parse(jsonString);

    if (isWsMessage(parsedMessage)) {
      return parsedMessage;
    }
  } catch {
    return;
  }
}
