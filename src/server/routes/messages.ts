import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { userService } from "../../services/user.service";
import { trackAbortion } from "../middleware/abortion-traker";
import { authenticateRoute } from "../middleware/auth.guard";
import { handleApiErrors } from "../middleware/error";
import { NotFoundError, UnatuorizedError } from "../middleware/error.models";
import { sendResponse } from "../middleware/response-writer";
import { User } from "../../data/entities/user.entity";

export async function getMessages(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    trackAbortion(res);
    await authenticateRoute(res, req);

    if (res.aborted) return;

    if (!res.user || !(res.user instanceof User)) throw new UnatuorizedError();

    const chatName = req.getParameter(0);

    if (!chatName) {
      throw new NotFoundError();
    }

    const chat = res.user.chats.find((chat) => chat.name === chatName);

    if (!chat) {
      throw new NotFoundError();
    }

    sendResponse(
      res,
      {
        success: true,
        data: chat.messages,
        error: null,
      },
      "200 OK",
    );
  } catch (error) {
    handleApiErrors(res, error);
  }
}
