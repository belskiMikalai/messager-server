import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { getCookie } from "./cookie-parser";
import { trackAbortion } from "./abortion-traker";
import { sessionService } from "../../services/session.service";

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
