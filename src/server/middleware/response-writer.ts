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
        `Session=${session.uuid}; Path=/; HttpOnly;`,
      );
    }
    res
      .writeStatus(status)
      .writeHeader(
        "Access-Control-Allow-Origin",
        process.env.CORS_ORIGIN ?? "*",
      )
      .writeHeader("Access-Control-Allow-Credentials", "true")
      .writeHeader("Content-Type", "application/json; charset=utf-8")
      .writeHeader("Cache-Control", "no-store")
      .writeHeader("Connection", "keep-alive")
      .end(body);
  });
}
