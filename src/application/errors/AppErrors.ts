import { HTTP_STATUS } from "../../shared/constants/httpStatus";
import { AppError } from "./AppError";


export class BadRequestError extends AppError {

  constructor(message = "Bad request", details?: Record<string, string>) {

    super(message, HTTP_STATUS.BAD_REQUEST, true, details);
  }
}