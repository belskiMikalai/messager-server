import { HttpResponse } from "uWebSockets.js";
import { ApiResponse } from "../server.models";
import { Session } from "../../data/entities/session.entity";

export function sendResponse<T>(
  res: HttpResponse,
  data: ApiResponse<T>,
  status: string,
  session?: Session,
): void {
  const body = JSON.stringify(data);

  res.cork(() => {
    if (session) {
      res.writeHeader(
        "Set-Cookie",
        `Session=${session.uuid}; Expires=${session.expiresAt.toUTCString()} Path=/; HttpOnly; SameSite=Strict`,
      );
    }
    res
      .writeStatus(status)

      .writeHeader("Content-Type", "application/json; charset=utf-8")
      .writeHeader("Cache-Control", "no-store")
      .writeHeader("Access-Control-Allow-Origin", "*") // or specific origin
      .writeHeader("Connection", "keep-alive")
      .end(body);
  });
}
