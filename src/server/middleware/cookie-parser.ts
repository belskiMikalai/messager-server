import { HttpRequest } from "uWebSockets.js";

export function getCookie(req: HttpRequest, name: string) {
  const cookieHeader = req.getHeader("cookie");
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split("; ");

  for (const c of cookies) {
    const [key, value] = c.split("=");
    if (key === name) return value;
  }

  return null;
}
