import { wsApp } from "../server";
import { handleLogin, handleRegistration } from "./auth";

export async function handleRoutes(): Promise<void> {
  wsApp.post("/login", handleLogin);
  wsApp.post("/register", handleRegistration);
}
