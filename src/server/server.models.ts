import { User } from "../data/entities/user.entity";

export type UserData = {
  user: User;
  url: string;
};

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: string | null;
}

export class ApiError extends Error {
  constructor(
    public status = "500 Internal Server Error",
    public code = 500,
    message = "Server Error",
  ) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export const isApiError = (error: unknown): error is ApiError => {
  return (
    error instanceof ApiError ||
    (error instanceof Error &&
      typeof (error as any).status === "number" &&
      typeof (error as any).code === "string")
  );
};
