import { wsApp } from "../server";
import { handleSignIn, handleRegistration } from "./auth";

export async function handleRoutes(): Promise<void> {
  wsApp.post("/login", handleSignIn);
  wsApp.post("/register", handleRegistration);
}
