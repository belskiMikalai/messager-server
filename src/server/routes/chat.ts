import { HttpResponse, HttpRequest } from "uWebSockets.js";
import { User } from "../../data/entities/user.entity";
import { trackAbortion } from "../middleware/abortion-traker";
import {
  authenticateFromSession,
  authenticateRoute,
} from "../middleware/auth.guard";
import { handleApiErrors } from "../middleware/error";
import { UnatuorizedError, BadRequestError } from "../middleware/error.models";
import { sendResponse } from "../middleware/response-writer";
import { parseJson } from "../middleware/json-parser";
import { chatDto } from "../../data/dto/chat.dto";
import { chatService } from "../../services/chat.service";
import { userService } from "../../services/user.service";
import { validateData } from "../middleware/validator";
import { getCookie } from "../middleware/cookie-parser";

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
    if (res.aborted) return;

    handleApiErrors(res, error);
  }
}

export async function createChat(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    trackAbortion(res);

    const sessionUuid = getCookie(req, "Session");

    if (!sessionUuid) {
      throw new UnatuorizedError();
    }

    const payload = await parseJson(res);

    if (res.aborted) return;

    await authenticateFromSession(res, sessionUuid);

    if (res.aborted) return;

    if (!res.user || !(res.user instanceof User)) throw new UnatuorizedError();

    const chatData = validateData<typeof chatDto>(payload, chatDto);

    const users = await Promise.all(
      chatData.users.map((id) => userService.findOne(id)),
    );

    if (res.aborted) return;

    const chat = await chatService.createOne(chatData.name, res.user, ...users);

    if (res.aborted) return;

    sendResponse(
      res,
      {
        success: true,
        data: chat,
        error: null,
      },
      "200 OK",
    );
  } catch (error) {
    if (res.aborted) return;

    handleApiErrors(res, error);
  }
}
