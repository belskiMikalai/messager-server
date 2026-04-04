import { HttpResponse } from "uWebSockets.js";
import { BadRequestError } from "./error.models";

export function parseJson(res: HttpResponse): Promise<any> {
  return new Promise((resolve, reject) => {
    let done = false;
    let buffer: Buffer | undefined;

    const safeResolve = (v: any) => {
      if (!done) {
        done = true;
        resolve(v);
      }
    };

    const safeReject = (e: any) => {
      if (!done) {
        done = true;
        reject(e);
      }
    };

    res.onAborted(() => safeReject(new Error("Request aborted")));

    res.onData((ab, isLast) => {
      const chunk = Buffer.from(ab);

      if (isLast) {
        try {
          const data = buffer ? Buffer.concat([buffer, chunk]) : chunk;

          const json = JSON.parse(data.toString());
          safeResolve(json);
        } catch (e) {
          res.close();
          safeReject(e);
        }
        return;
      }

      buffer = buffer ? Buffer.concat([buffer, chunk]) : chunk;
    });
  });
}
