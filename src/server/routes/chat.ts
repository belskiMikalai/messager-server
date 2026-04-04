import { HttpResponse, HttpRequest } from "uWebSockets.js";
import { User } from "../../data/entities/user.entity";
import { trackAbortion } from "../middleware/abortion-traker";
import { authenticateRoute } from "../middleware/auth.guard";
import { handleApiErrors } from "../middleware/error";
import { UnatuorizedError, NotFoundError } from "../middleware/error.models";
import { sendResponse } from "../middleware/response-writer";

export async function getChats(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    trackAbortion(res);
    await authenticateRoute(res, req);

    if (res.aborted) return;

    if (!res.user || !(res.user instanceof User)) throw new UnatuorizedError();

    sendResponse(
      res,
      {
        success: true,
        data: res.user.chats,
        error: null,
      },
      "200 OK",
    );
  } catch (error) {
    handleApiErrors(res, error);
  }
}
