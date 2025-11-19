
import { injectable } from 'tsyringe';
import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config/config';
import { ITokenService } from '../../domain/interface/services/ITokenServices';
import { TokenPayload } from '../../shared/types/TokenPayloads';

@injectable()
export class JwtService implements ITokenService {

    generateAccessToken(payload: object): string {
        return jwt.sign(
            payload,
            config.jwt.accessSecret,
            { expiresIn: config.jwt.expiresIn as SignOptions['expiresIn'] }
        );
    }

    generateRefreshToken(payload: object): string {
        return jwt.sign(
            payload,
            config.jwt.refreshSecret,
            { expiresIn: config.jwt.refreshExpiresIn as SignOptions['expiresIn'] }
        );
    }

    verifyAccessToken(token: string): object | null {
        try {
            return jwt.verify(token, config.jwt.accessSecret) as object;
        } catch {
            return null;
        }
    }

    verifyRefreshToken(token: string): TokenPayload | null {
        try {
            return jwt.verify(token, config.jwt.refreshSecret) as TokenPayload;
        } catch {
            return null;
        }
    }

}
