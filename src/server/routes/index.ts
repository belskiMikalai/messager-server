import { wsApp } from "../server";
import { handleSignIn, handleRegistration } from "./auth";

export function handleRoutes(): void {
  wsApp.post("/login", handleSignIn);
  wsApp.post("/register", handleRegistration);
}
