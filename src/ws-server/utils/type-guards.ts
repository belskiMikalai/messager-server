import { isNumber, isObject, isString } from "../../utils/type-guards";
import { WsMessage, WsMessageType } from "../ws-message/models";

const isMessageType = (v: unknown): v is WsMessageType =>
  isString(v) && Object.values(WsMessageType).includes(v as WsMessageType);

export function isWsMessage(v: unknown): v is WsMessage {
  if (!isObject(v)) return false;

  return isString(v.id) && isMessageType(v.type) && isString(v.payload);
}
