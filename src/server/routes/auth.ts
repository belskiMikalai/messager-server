import { HttpRequest, HttpResponse } from "uWebSockets.js";
import { registerDto, signInDto } from "../../data/dto/auth.dto";
import { authService } from "../../services/auth.service";
import { setCookies } from "../middleware/cookie-writer";
import { handleApiErrors } from "../middleware/error";
import { parseJson } from "../middleware/json-parser";
import { sendResponse } from "../middleware/response-writer";
import { validateData } from "../middleware/validator";
import { trackAbortion } from "../middleware/abortion-traker";

export async function handleSignIn(
  res: HttpResponse,
  req: HttpRequest,
): Promise<void> {
  try {
    trackAbortion(res);
    const parsedData = await parseJson(res);

    if (res.aborted) return;

    const signInData = validateData<typeof signInDto>(parsedData, signInDto);

    const session = await authService.signIn(signInData);

    if (res.aborted) return;

    sendResponse(
      res,
      { success: true, data: null, error: null },
      "200 OK",
      session,
    );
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
    trackAbortion(res);
    const parsedData = await parseJson(res);

    if (res.aborted) return;

    const regiseterData = validateData<typeof registerDto>(
      parsedData,
      registerDto,
    );

    const session = await authService.regiseter(regiseterData);

    if (res.aborted) return;

    sendResponse(
      res,
      { success: true, data: null, error: null },
      "201 Created",
      session,
    );
  } catch (error) {
    if (res.aborted) return;

    handleApiErrors(res, error);
  }
}
