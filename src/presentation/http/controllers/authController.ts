import { inject, injectable } from "tsyringe";
import { IAuthController } from "../interfaces/IAuthController";
import { IHttpRequest } from "../interfaces/IHttpRequest";
import { HttpResponse } from "../helper/HttpResponse";
import { buildResponse } from "../../../infrastructure/utils/responseBuilder";
import { HTTP_STATUS } from "../../../shared/constants/httpStatus";
import { BadRequestError } from "../../../application/errors/AppErrors";
import { IGoogleOAuthUseCase } from "../../../application/interfaces/IAuthUsecases";
import { IMergeFavoritesUseCase } from "../../../application/interfaces/IMergeFavoritesUseCase";

@injectable()
export class AuthController implements IAuthController {
    constructor(
        @inject('IGoogleOAuthUseCase') private _googleOAuthUseCase: IGoogleOAuthUseCase,
        @inject('IMergeFavoritesUseCase') private _mergeFavoritesUseCase: IMergeFavoritesUseCase
    ) { }

    googleLogin = async (httpRequest: IHttpRequest) => {
        const { token } = httpRequest.body;

        if (!token) {
            throw new BadRequestError("Google token is required");
        }

        const { user } = await this._googleOAuthUseCase.execute(token);

        const sessionId = httpRequest.sessionId;
        if (sessionId && user.id) {
            try {
                await this._mergeFavoritesUseCase.execute(user.id, sessionId);
            } catch (error) {
                console.error("Error merging favorites:", error);
            }
        }

        return new HttpResponse(HTTP_STATUS.OK, {
            ...buildResponse(true, 'User login successful', { user }),
            accessToken: user.accessToken,
            refreshToken: user.refreshToken,
        });
    }
}