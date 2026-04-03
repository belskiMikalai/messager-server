import { ApiError } from "../server.models";

export class BadRequestError extends ApiError {
  constructor(message = "Cannot process request") {
    super("400 Bad Request", 400, message);
  }
}

export class UnatuorizedError extends ApiError {
  constructor(message = "Authentication requiered") {
    super("401 Unauthorized", 401, message);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "No access rights") {
    super("403 Forbidden", 403, message);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resourse not found") {
    super("404 Not Found", 404, message);
  }
}

export class MethodNotAllowedError extends ApiError {
  constructor(message = "Not allowed") {
    super("405 Method Not Allowed", 405, message);
  }
}
