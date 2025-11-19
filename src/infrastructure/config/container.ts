import "reflect-metadata";
import { container } from "tsyringe";
import { GoogleOAuthUseCase } from "../../application/useCases/GoogleOAuthUseCase";
import { AuthController } from "../../presentation/http/controllers/authController";
import { OAuthService } from "../services/OAuthService";
import { AxiosHttpClient } from "../services/AxiosHttpClient";
import { MongoUserRepository } from "../db/repository/MongoUserRepository";
import { JwtService } from "../services/JwtService";

container.registerSingleton("IHttpClient", AxiosHttpClient);
container.registerSingleton("IOAuthService", OAuthService);
container.registerSingleton("IUserRepository", MongoUserRepository);
container.registerSingleton("ITokenService", JwtService);
container.registerSingleton("IGoogleOAuthUseCase", GoogleOAuthUseCase);
container.registerSingleton(AuthController);

export { container };