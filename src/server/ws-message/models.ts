import { isNumber, isObject, isString } from "../../utils/type-guards";

export enum WsMessageType {
  MESSAGE_CREATED = "MESSAGE_CREATED",
  SEND_MESSAGE = "SEND_MESSAGE",
  EVENT = "EVENT",
  ERROR = "ERROR",
}

export enum WsMessageStaus {
  SENT = "SENT",
  DELIVERED = "DELIVERED",
  READ = "READ",
  ERROR = "ERROR",
}

export interface WsMessagePayload {
  id: string;
  type: WsMessageType;
  payload: WsMessage;
}

export interface WsMessage {
  content: string;
  chatId: number;
}

export interface WsEvent extends WsMessagePayload {}

export interface WsError extends Omit<WsMessagePayload, "payload"> {
  code: number;
  message: string;
}

const isMessageType = (v: unknown): v is WsMessageType =>
  isString(v) && Object.values(WsMessageType).includes(v as WsMessageType);

export function isWsMessagePayload(v: unknown): v is WsMessagePayload {
  if (!isObject(v)) return false;

  return isString(v.id) && isMessageType(v.type) && isWsMessage(v.payload);
}

export function isWsMessage(v: unknown): v is WsMessage {
  if (!isObject(v)) return false;

  return isString(v.content) && isNumber(v.chatId);
}
