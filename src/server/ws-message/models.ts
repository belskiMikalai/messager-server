import { isNumber, isObject, isString } from "../../utils/type-guards";

export enum WsMessageType {
  MESSAGE_CREATED = "MESSAGE_CREATED",
  SEND_MESSAGE = "SEND_MESSAGE",
  EVENT = "EVENT",
  ERROR = "ERROR",
  CALL_INITIATED = "CALL_INITIATED",
  CALL_ACCEPTED = "CALL_ACCEPTED",
  CALL_REJECTED = "CALL_REJECTED",
  OFFER = "OFFER",
  ANSWER = "ANSWER",
  ICE_CANDIDATE = "ICE_CANDIDATE",
  AUDIO_FRAME = "AUDIO_FRAME",
  AUDIO_BROADCAST = "AUDIO_BROADCAST",
  JOIN_GROUP_CALL = "JOIN_GROUP_CALL", // ADD
  LEAVE_GROUP_CALL = "LEAVE_GROUP_CALL",
}

export const WEBRTC_TYPE = [
  "CALL_INITIATED",
  "CALL_ACCEPTED",
  "CALL_REJECTED",
  "OFFER",
  "ANSWER",
  "ICE_CANDIDATE",
] as WsMessageType[];

export const isWebRtcType = (type: WsMessageType): boolean =>
  WEBRTC_TYPE.includes(type);

export const isAudioType = (type: WsMessageType): boolean =>
  ["JOIN_GROUP_CALL", "LEAVE_GROUP_CALL", "AUDIO_BROADCAST"].includes(type);

export enum WsMessageStaus {
  SENT = "SENT",
  DELIVERED = "DELIVERED",
  READ = "READ",
  ERROR = "ERROR",
}

export interface WsMessagePayload {
  id: string;
  type: WsMessageType;
  payload: any;
}

export interface WsMessage {
  content: string;
  chatId: number;
}

export interface CallInvited {
  chatId: number;
  callerId: number;
}
export interface CallAction {
  chatId: number;
  callerId: number;
  calleeId: number;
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

  // return isString(v.id) && isMessageType(v.type) && isWsMessage(v.payload);
  return isString(v.id) && isMessageType(v.type);
}

export function isWsMessage(v: unknown): v is WsMessage {
  if (!isObject(v)) return false;

  return isNumber(v.chatId);
}
