import {
  ChatUser,
  ChatMessage,
  ChatRoom,
  WebSocketPayload,
} from "../ws-server/server.models";

export const isString = (v: unknown): v is string => typeof v === "string";

export const isBoolean = (v: unknown): v is boolean => typeof v === "boolean";

export const isNumber = (v: unknown): v is number =>
  typeof v === "number" && !isNaN(v);

export const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;

export const isDate = (v: unknown): v is Date =>
  v instanceof Date && !isNaN(v.getTime());

export function isChatUser(v: unknown): v is ChatUser {
  if (!isObject(v)) return false;

  return (
    isString(v.id) &&
    isString(v.name) &&
    (v.avatar === undefined || isString(v.avatar)) &&
    (v.isOnline === undefined || isBoolean(v.isOnline))
  );
}

export function isChatMessage(v: unknown): v is ChatMessage {
  if (!isObject(v)) return false;

  const timestampValid =
    isDate(v.timestamp) ||
    (isString(v.timestamp) && !isNaN(Date.parse(v.timestamp)));

  return (
    isString(v.id) &&
    isString(v.content) &&
    isString(v.sender) && // assuming enum serialized as string
    isString(v.senderName) &&
    timestampValid &&
    (v.isRead === undefined || isBoolean(v.isRead))
  );
}
export function isChatRoom(v: unknown): v is ChatRoom {
  if (!isObject(v)) return false;

  return (
    isString(v.id) &&
    isString(v.name) &&
    (v.description === undefined || isString(v.description)) &&
    Array.isArray(v.users) &&
    v.users.every(isChatUser) &&
    (v.lastMessage === undefined || isChatMessage(v.lastMessage))
  );
}

const allowedTypes = [
  "message",
  "join",
  "leave",
  "typing",
  "read",
  "error",
] as const;

type WSMessageType = (typeof allowedTypes)[number];

const isWSMessageType = (v: unknown): v is WSMessageType =>
  isString(v) && allowedTypes.includes(v as WSMessageType);

export function isWebSocketPayload(v: unknown): v is WebSocketPayload {
  if (!isObject(v)) return false;

  return (
    isWSMessageType(v.type) &&
    isNumber(v.timestamp) &&
    (v.roomId === undefined || isString(v.roomId)) &&
    "data" in v // cannot validate yet (depends on type)
  );
}
