import { HttpResponse } from "uWebSockets.js";

export function trackAbortion(res: HttpResponse): void {
  res.aborted = false;
  res.onAborted(() => {
    res.aborted = true;
  });
}
