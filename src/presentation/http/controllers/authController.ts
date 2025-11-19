import { inject, injectable } from "tsyringe";
import { IAuthController } from "../interfaces/IAuthController";
import { IHttpRequest } from "../interfaces/IHttpRequest";
import { HttpResponse } from "../helper/HttpResponse";
import { buildResponse } from "../../../infrastructure/utils/responseBuilder";
import { HTTP_STATUS } from "../../../shared/constants/httpStatus";
import { BadRequestError } from "../../../application/errors/AppErrors";
import { IGoogleOAuthUseCase } from "../../../application/interfaces/IAuthUsecases";



@injectable()
export class AuthController implements IAuthController {

    constructor(
        @inject('IGoogleOAuthUseCase') private _googleOAuthUseCase: IGoogleOAuthUseCase
    ) { }

    googleLogin = async (httpRequest: IHttpRequest) => {

        const { token } = httpRequest.body;

        if (!token) {
            throw new BadRequestError("Google token is required");
        }

        const { user } = await this._googleOAuthUseCase.execute(token);

        return new HttpResponse(HTTP_STATUS.OK, {
            ...buildResponse(true, 'User login successful', { user }),
            accessToken: user.accessToken,
            refreshToken: user.refreshToken,
        });
    }
}