import { isWsMessagePayload, WsMessagePayload } from "./models";

export function parseMessageBuffer(
  message: ArrayBuffer,
): WsMessagePayload | undefined {
  try {
    const decoder = new TextDecoder("utf-8");
    const jsonString = decoder.decode(message);
    const parsedMessage = JSON.parse(jsonString);

    if (isWsMessagePayload(parsedMessage)) {
      return parsedMessage;
    }
  } catch {
    return;
  }
}
