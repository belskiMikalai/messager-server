import { HttpRequest, HttpResponse } from "uWebSockets.js";

export function handleCORS(res: HttpResponse, req: HttpRequest): void {
  res.cork(() => {
    res
      .writeStatus("204 No Content")
      .writeHeader(
        "Access-Control-Allow-Origin",
        process.env.CORS_ORIGIN ?? "*",
      )
      .writeHeader("Access-Control-Allow-Credentials", "true")
      .writeHeader(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS",
      )
      .writeHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization",
      )
      .writeHeader("Access-Control-Max-Age", "86400")
      .end();
  });
}
