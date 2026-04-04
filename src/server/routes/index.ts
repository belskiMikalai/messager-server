import { wsApp } from "../server";
import { handleSignIn, handleRegistration } from "./auth";
import { getMessages } from "./messages";
import { getUsers } from "./users";

export function handleRoutes(): void {
  wsApp
    .post("/login", handleSignIn)
    .post("/register", handleRegistration)
    .get("/users", getUsers)
    .get("/messages", getMessages);
}
