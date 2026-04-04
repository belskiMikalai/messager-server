import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { signInDto } from "../../data/dto/auth.dto";
import { authService } from "../../services/auth.service";
import { handleApiErrors } from "../middleware/error";
import { BadRequestError } from "../middleware/error.models";
import { validateData } from "../middleware/validator";
import { sendResponse } from "../middleware/response-writer";
import { Session } from "../../data/entities/session.entity";
import { parseJson } from "../middleware/json-parser";

export async function handleSignIn(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  /* Read the body until done or error */
  res.onAborted(() => {
    res.aborted = true;
  });

  try {
    const parsedData = await parseJson(res);

    // if aborted == some error ? or should I simply return
    if (res.aborted) new BadRequestError("Invalid data");

    // NEED THIS FOR CORRECT TYPING! signInDto -> z.Object for validation
    const signInData = validateData<typeof signInDto>(parsedData, signInDto);
    const session = await authService.signIn(signInData);

    if (res.aborted) new BadRequestError("Session expired");

    // CONTEXT:
    // Corking a response is a performance improvement in both CPU and network, as you ready the IO system for writing multiple chunks at once.
    // By default, you're corked in the immediately executing top portion of the route handler. In all other cases, such as when returning from
    // await, or when being called back from an async database request or anything that isn't directly executing in the route handler, you'll want
    // to cork before calling writeStatus, writeHeader or just write. Corking takes a callback in which you execute the writeHeader, writeStatus and
    // such calls, in one atomic IO operation. This is important, not only for TCP but definitely for TLS where each write would otherwise result
    // in one TLS block being sent off, each with one send syscall.
    //
    // Example usage:
    //
    // res.cork(() => {
    //  res.writeStatus("200 OK").writeHeader("Some", "Value").write("Hello world!");
    // });
    res.cork(() => {
      setCookies(res, session);
      sendResponse(res, { success: true, data: null, error: null }, "200 OK");
    });
  } catch (error) {
    handleApiErrors(res, error);
  }
}

function setCookies(res: HttpResponse, session: Session) {
  // TODO: Add Secure; later for https
  res.writeHeader(
    "Set-Cookie",
    `Session=${session.uuid}; Expires=${session.expiresAt.toUTCString()} Path=/; HttpOnly; SameSite=Strict`,
  );
}

export async function handleRegistration(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {}
