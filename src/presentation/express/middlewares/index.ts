import { container } from "tsyringe";
import { AuthMiddleware } from "./authMiddleware";
import { sessionMiddleware } from "./sessionMiddleware";

const authMiddleware = container.resolve(AuthMiddleware);

export const authenticate = authMiddleware.authenticate();
export { sessionMiddleware };