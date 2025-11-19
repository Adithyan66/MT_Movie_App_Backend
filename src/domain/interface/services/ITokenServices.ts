import { TokenPayload } from "../../../shared/types/TokenPayloads";


export interface ITokenService {

  generateAccessToken(payload: object): string;
  generateRefreshToken(payload: object): string;
  verifyAccessToken(token: string): object | null;
  verifyRefreshToken(token: string): TokenPayload | null;

}
