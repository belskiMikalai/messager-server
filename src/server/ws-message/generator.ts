import { uuid } from "uuidv4";
import {
  WsError,
  WsEvent,
  WsMessage,
  WsMessagePayload,
  WsMessageType,
} from "./models";

export function createResponseMessage(
  id: string,
  payload: WsMessage,
): WsMessagePayload {
  return {
    id: id,
    type: WsMessageType.MESSAGE_CREATED,
    payload: payload,
  };
}

export function createEvent(payload: WsMessage): WsEvent {
  return {
    id: uuid(),
    type: WsMessageType.EVENT,
    payload: payload,
  };
}

export function createError(code: number, message: string): WsError {
  return {
    id: uuid(),
    type: WsMessageType.ERROR,
    code: code,
    message: message,
  };
}
