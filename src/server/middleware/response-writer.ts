import { HttpResponse } from "uWebSockets.js";
import { ApiResponse } from "../server.models";

export function sendResponse<T>(
  res: HttpResponse,
  data: ApiResponse<T>,
  status: string,
): void {
  const body = JSON.stringify(data);

  res
    .writeStatus(status)
    .writeHeader("Content-Type", "application/json; charset=utf-8")
    .writeHeader("Content-Length", Buffer.byteLength(body).toString())
    .writeHeader("Cache-Control", "no-store")
    .writeHeader("Access-Control-Allow-Origin", "*") // or specific origin
    .writeHeader("Connection", "keep-alive")
    .end(body);
}
