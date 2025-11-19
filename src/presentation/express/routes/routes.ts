import { Router } from "express";
import { expressAdapter } from "../../adaptors/ExpressAdaptor";
import { AuthController } from "../../http/controllers/authController";
import { container } from "../../../infrastructure/config/container";


const router = Router();

const authController = container.resolve(AuthController)

router.post('/google/callback', expressAdapter(authController.googleLogin))

export default router