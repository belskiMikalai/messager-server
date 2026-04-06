import { wsApp } from "../server";
import { handleSignIn, handleRegistration } from "./auth";
import { createChat, getChats } from "./chat";
import { handleCORS } from "./cors";
import { getMessages } from "./messages";
import { getCurrentUser, getUsers } from "./users";

export function handleRoutes(): void {
  //get params working!
  wsApp
    .post("/login", handleSignIn)
    .post("/register", handleRegistration)
    .post("/chats", createChat)
    .get("/users/:name", getUsers)
    .get("/chats", getChats)
    .get("/messages/:chat", getMessages)
    .get("/me", getCurrentUser)
    .options("/*", handleCORS);
}
