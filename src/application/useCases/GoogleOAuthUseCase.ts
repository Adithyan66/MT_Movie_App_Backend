

import { injectable, inject } from "tsyringe";
import { IUserRepository } from '../../domain/interface/repositories/IUserRepository';
import { IOAuthService } from '../../domain/interface/services/IOAuthService';
import { User } from '../../domain/entities/User';
import { SafeUser } from '../dto/safeUser';
import { LoginUserResponse } from '../dto/LoginUserResponse';
import { IGoogleOAuthUseCase } from '../interfaces/IAuthUsecases';
import { ITokenService } from '../../domain/interface/services/ITokenServices';



@injectable()
export class GoogleOAuthUseCase implements IGoogleOAuthUseCase {
    constructor(
        @inject("IUserRepository") private _userRepository: IUserRepository,
        @inject("IOAuthService") private _oauthService: IOAuthService,
        @inject("ITokenService") private _jwtService: ITokenService,
    ) { }

    async execute(token: string): Promise<LoginUserResponse> {

        const profile = await this._oauthService.verifyGoogleToken(token);

        let user = await this._userRepository.findByGoogleId(profile.id);

        if (!user) {
            const newUser = new User({
                userName: profile.name,
                email: profile.email,
                googleId: profile.id,
                profilePicUrl: profile.picture,
            });

            user = await this._userRepository.saveUser(newUser);
        }


        const accessToken = this._jwtService.generateAccessToken({
            userId: user.id!
        });

        const refreshToken = this._jwtService.generateRefreshToken({
            userId: user.id!
        });

        const safeUser: SafeUser = {
            id: user.id!,
            userName: user.userName,
            email: user.email,
            profilePicUrl: user.profilePicUrl,

        };

        const tokens = {
            accessToken,
            refreshToken
        }

        const response = {
            email: safeUser.email,
            id: safeUser.id,
            profilePicUrl: safeUser.profilePicUrl,
            userName: safeUser.userName,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken
        }

        return new LoginUserResponse(response)
    }

}
