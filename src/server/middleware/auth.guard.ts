import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { getCookie } from "./cookie-parser";
import { trackAbortion } from "./abortion-traker";
import { sessionService } from "../../services/session.service";
import { UnatuorizedError } from "./error.models";

export async function authenticate(
  res: HttpResponse,
  req: HttpRequest,
): Promise<boolean> {
  const sessionUuid = getCookie(req, "Session");

  if (!sessionUuid) {
    return false;
  }

  try {
    const session = await sessionService.findOne(sessionUuid);
    res.user = session.user;

    return true;
  } catch {}

  return false;
}

export async function authenticateRoute(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  const isAuth = await authenticate(res, req);

  if (!isAuth) throw new UnatuorizedError();
}
