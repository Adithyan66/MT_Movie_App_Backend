import "reflect-metadata";
import { container } from "tsyringe";
import { GoogleOAuthUseCase } from "../../application/useCases/GoogleOAuthUseCase";
import { MoviesListUseCase } from "../../application/useCases/MoviesListUseCase";
import {
  AddFavoriteUseCase,
  RemoveFavoriteUseCase,
  GetFavoritesUseCase,
  CheckFavoriteUseCase,
} from "../../application/useCases/FavoriteUseCases";
import { MergeFavoritesUseCase } from "../../application/useCases/MergeFavoritesUseCase";
import { AuthController } from "../../presentation/http/controllers/authController";
import { MovieController } from "../../presentation/http/controllers/movieController";
import { OAuthService } from "../services/OAuthService";
import { AxiosHttpClient } from "../services/AxiosHttpClient";
import { MongoUserRepository } from "../db/repository/MongoUserRepository";
import { FileFavoriteRepository } from "../db/repository/FileFavoriteRepository";
import { JwtService } from "../services/JwtService";

container.registerSingleton("IHttpClient", AxiosHttpClient);
container.registerSingleton("IOAuthService", OAuthService);
container.registerSingleton("IUserRepository", MongoUserRepository);
container.registerSingleton("IFavoriteRepository", FileFavoriteRepository);
container.registerSingleton("ITokenService", JwtService);
container.registerSingleton("IGoogleOAuthUseCase", GoogleOAuthUseCase);
container.registerSingleton("IMoviesListUseCase", MoviesListUseCase);
container.registerSingleton("IAddFavoriteUseCase", AddFavoriteUseCase);
container.registerSingleton("IRemoveFavoriteUseCase", RemoveFavoriteUseCase);
container.registerSingleton("IGetFavoritesUseCase", GetFavoritesUseCase);
container.registerSingleton("ICheckFavoriteUseCase", CheckFavoriteUseCase);
container.registerSingleton("IMergeFavoritesUseCase", MergeFavoritesUseCase);
container.registerSingleton(AuthController);
container.registerSingleton(MovieController);

export { container };