import { Router } from "express";
import { expressAdapter } from "../../adaptors/ExpressAdaptor";
import { AuthController } from "../../http/controllers/authController";
import { container } from "../../../infrastructure/config/container";
import { MovieController } from "../../http/controllers/movieController";
import { authenticate, sessionMiddleware } from "../middlewares";

const router = Router();

const authController = container.resolve(AuthController);
const movieController = container.resolve(MovieController);

router.post("/google/callback", sessionMiddleware, expressAdapter(authController.googleLogin));
router.get("/movies/search", sessionMiddleware, authenticate, expressAdapter(movieController.searchMovies));
router.post("/movies/favorites", sessionMiddleware, authenticate, expressAdapter(movieController.addFavorite));
router.delete("/movies/favorites", sessionMiddleware, authenticate, expressAdapter(movieController.removeFavorite));
router.get("/movie/favorites", sessionMiddleware, authenticate, expressAdapter(movieController.getFavorites));
router.get("/movie/favorite/check", sessionMiddleware, authenticate, expressAdapter(movieController.checkFavorite));

export default router;