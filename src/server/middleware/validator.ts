import * as z from "zod";
import { BadRequestError } from "./error.models";

export function validateData<T extends z.ZodObject>(
  data: unknown,
  validator: T,
): z.infer<T> {
  try {
    return validator.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new BadRequestError(
        error.issues.map((issue) => issue.message).join(),
      );
    }
    throw new BadRequestError("Invalid request");
  }
}
