import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { ApiResponse, isApiError } from "../server.models";

export function handleApiErrors(
  res: HttpResponse,
  req: HttpRequest,
  error: Error,
): void {
  if (isApiError(error)) {
    res.writeStatus(error.status).end(getErrorResponse(error.message));
    return;
  }

  res.writeStatus("500 Internal Server Error").end();
}

function getErrorResponse(message: string): string {
  const errorResponse: ApiResponse<null> = {
    success: false,
    data: null,
    error: message,
  };
  return JSON.stringify(errorResponse);
}
