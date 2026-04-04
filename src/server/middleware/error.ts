import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { ApiResponse, isApiError } from "../server.models";
import { sendResponse } from "./response-writer";

export function handleApiErrors(res: HttpResponse, error: unknown): void {
  const errorStore = {
    status: "500 Internal Server Error",
    message: "Server error",
  };

  if (isApiError(error)) {
    errorStore.status = error.status;
    errorStore.message = error.message;
  } else if (process.env.NODE_ENV === "development") {
    throw error;
  }
  console.log(process.env.NODE_ENV);

  sendResponse(
    res,
    {
      success: false,
      data: null,
      error: errorStore.message,
    },
    errorStore.status,
  );
}
