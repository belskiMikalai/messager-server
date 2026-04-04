import { HttpResponse } from "uWebSockets.js";
import { Session } from "../../data/entities/session.entity";

export function setCookies(res: HttpResponse, session: Session) {
  // TODO: Add Secure; later for https

  res.cork(() => {
    res.writeHeader(
      "Set-Cookie",
      `Session=${session.uuid}; Expires=${session.expiresAt.toUTCString()} Path=/; HttpOnly; SameSite=Strict`,
    );
  });
}
