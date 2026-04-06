import { HttpResponse, HttpRequest } from "uWebSockets.js";
import { trackAbortion } from "../middleware/abortion-traker";
import { handleApiErrors } from "../middleware/error";
import { NotFoundError } from "../middleware/error.models";
import { userService } from "../../services/user.service";
import { sendResponse } from "../middleware/response-writer";
import { authenticateRoute } from "../middleware/auth.guard";

export async function getUsers(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    trackAbortion(res);

    const userName = req.getParameter(0);

    if (!userName) {
      throw new NotFoundError();
    }

    await authenticateRoute(res, req);

    if (res.aborted) return;

    const usersByName = await userService.findAllByName(userName);

    if (res.aborted) return;

    sendResponse(
      res,
      {
        success: true,
        data: usersByName,
        error: null,
      },
      "200 OK",
    );
  } catch (error) {
    handleApiErrors(res, error);
  }
}

export async function getCurrentUser(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  {
    try {
      trackAbortion(res);

      await authenticateRoute(res, req);

      if (res.aborted) return;

      sendResponse(
        res,
        {
          success: true,
          data: res.user,
          error: null,
        },
        "200 OK",
      );
    } catch (error) {
      handleApiErrors(res, error);
    }
  }
}
