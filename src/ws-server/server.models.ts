/**
 * Chat Types and Interfaces
 *
 * These types define the structure for the chat application.
 * They are designed to be compatible with WebSocket communication
 * for future real-time chat functionality.
 */

// Message sender types
export type MessageSender = "user" | "other" | "system";

// Connection states for WebSocket
export type ConnectionState =
  | "disconnected"
  | "connecting"
  | "connected"
  | "error";

/**
 * ChatMessage interface
 * Represents a single message in the chat
 */
export interface ChatMessage {
  /** Unique identifier for the message */
  id: string;
  /** The content of the message */
  content: string;
  /** Who sent the message */
  sender: MessageSender;
  /** Display name of the sender */
  senderName: string;
  /** Timestamp when the message was sent */
  timestamp: Date;
  /** Optional: Whether the message was read */
  isRead?: boolean;
}

/**
 * ChatUser interface
 * Represents a user in the chat
 */
export interface ChatUser {
  /** Unique identifier for the user */
  id: string;
  /** User's display name */
  name: string;
  /** Optional: User's avatar URL */
  avatar?: string;
  /** Whether the user is currently online */
  isOnline?: boolean;
}

/**
 * ChatRoom interface
 * Represents a chat room/channel
 */
export interface ChatRoom {
  /** Unique identifier for the room */
  id: string;
  /** Room name */
  name: string;
  /** Optional: Room description */
  description?: string;
  /** List of users in the room */
  users: ChatUser[];
  /** Last message in the room */
  lastMessage?: ChatMessage;
}

/**
 * WebSocket message payload
 * This is the structure sent over WebSocket
 */
export interface WebSocketPayload {
  /** Type of the message */
  type: "message" | "join" | "leave" | "typing" | "read" | "error";
  /** The actual payload data */
  data: unknown;
  /** Optional: Room ID if applicable */
  roomId?: string;
  /** Timestamp of the message */
  timestamp: number;
}

/**
 * Chat handlers type definition
 * These handlers are designed for WebSocket integration
 */
export interface ChatHandlers {
  /** Handler for sending a message */
  onSendMessage: (content: string) => void;
  /** Handler for when a message is received */
  onMessageReceived: (message: ChatMessage) => void;
  /** Handler for when a user joins */
  onUserJoined: (user: ChatUser) => void;
  /** Handler for when a user leaves */
  onUserLeft: (user: ChatUser) => void;
  /** Handler for typing indicator */
  onUserTyping: (userId: string, isTyping: boolean) => void;
  /** Handler for connection state changes */
  onConnectionStateChange: (state: ConnectionState) => void;
  /** Handler for errors */
  onError: (error: string) => void;
}

/**
 * UseChatReturn interface
 * Return type for the useChat hook
 */
export interface UseChatReturn {
  /** Current messages in the chat */
  messages: ChatMessage[];
  /** Current connection state */
  connectionState: ConnectionState;
  /** Current user */
  currentUser: ChatUser;
  /** Whether someone is typing */
  isTyping: boolean;
  /** Error message if any */
  error: string | null;
  /** Chat handlers for WebSocket integration */
  handlers: ChatHandlers;
  /** Function to send a message */
  sendMessage: (content: string) => void;
  /** Function to send typing status */
  sendTypingStatus: (isTyping: boolean) => void;
  /** Function to clear all messages */
  clearMessages: () => void;
}
