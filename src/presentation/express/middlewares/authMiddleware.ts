



import { Request, Response, NextFunction } from 'express';
import { ITokenService } from '../../../domain/interface/services/ITokenServices';
import { HTTP_STATUS } from '../../../shared/constants/httpStatus';
import { inject, injectable } from 'tsyringe';
import { buildResponse } from '../../../infrastructure/utils/responseBuilder';
import { IUserRepository } from '../../../domain/interface/repositories/IUserRepository';



interface AuthenticatedRequest extends Request {
    user?: string;
}

interface AccessTokenPayload {
    userId: string;
}

@injectable()
export class AuthMiddleware {

    constructor(
        @inject('ITokenService') private readonly tokenService: ITokenService,
        @inject('IUserRepository') private readonly userRepository: IUserRepository
    ) { }

    authenticate() {
        
        return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
            try {

                if (req.headers.authorization) {

                    const authHeader = req.headers.authorization;

                    const token = authHeader.split(' ')[1];
                    const payload = this.tokenService.verifyAccessToken(token) as AccessTokenPayload | null;

                    if (!payload) {
                        return next();
                    }

                    const user = await this.userRepository.findById(payload.userId);
                    req.user = user?.id;
                }

                next();

            } catch (error: any) {
                return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(
                    buildResponse(false, error.message || 'Internal server error', undefined, "Something went wrong")
                );
            }
        };
    }
}
