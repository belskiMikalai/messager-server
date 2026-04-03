import { isObject, isString } from "../../utils/type-guards";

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

export interface WsMessage {
  id: string;
  type: WsMessageType;
  payload: string;
}

export interface WsEvent extends WsMessage {}

export interface WsError extends Omit<WsMessage, "payload"> {
  code: number;
  message: string;
}

const isMessageType = (v: unknown): v is WsMessageType =>
  isString(v) && Object.values(WsMessageType).includes(v as WsMessageType);

export function isWsMessage(v: unknown): v is WsMessage {
  if (!isObject(v)) return false;

  return isString(v.id) && isMessageType(v.type) && isString(v.payload);
}
