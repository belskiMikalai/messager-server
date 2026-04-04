import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { registerDto, signInDto } from "../../data/dto/auth.dto";
import { authService } from "../../services/auth.service";
import { setCookies } from "../middleware/cookie-writer";
import { handleApiErrors } from "../middleware/error";
import { parseJson } from "../middleware/json-parser";
import { sendResponse } from "../middleware/response-writer";
import { validateData } from "../middleware/validator";

export async function handleSignIn(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    res.aborted = false;

    res.onAborted(() => {
      res.aborted = true;
    });

    const parsedData = await parseJson(res);

    if (res.aborted) return;

    const signInData = validateData<typeof signInDto>(parsedData, signInDto);

    const session = await authService.signIn(signInData);

    if (res.aborted) return;

    res.cork(() => {
      setCookies(res, session);
      sendResponse(res, { success: true, data: null, error: null }, "200 OK");
    });
  } catch (error) {
    if (res.aborted) return;

    handleApiErrors(res, error);
  }
}

export async function handleRegistration(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    res.aborted = false;

    res.onAborted(() => {
      res.aborted = true;
    });

    const parsedData = await parseJson(res);

    if (res.aborted) return;

    const regiseterData = validateData<typeof registerDto>(
      parsedData,
      registerDto,
    );

    const session = await authService.regiseter(regiseterData);

    if (res.aborted) return;

    res.cork(() => {
      setCookies(res, session);
      sendResponse(
        res,
        { success: true, data: null, error: null },
        "201 Created",
      );
    });
  } catch (error) {
    if (res.aborted) return;

    handleApiErrors(res, error);
  }
}
