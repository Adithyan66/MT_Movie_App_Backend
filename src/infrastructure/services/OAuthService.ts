import { IOAuthService, OAuthProfile } from '../../domain/interface/services/IOAuthService';
import { IHttpClient } from '../../domain/interface/services/IHttpClient';
import { injectable, inject } from 'tsyringe';
import { config } from '../config/config';

@injectable()
export class OAuthService implements IOAuthService {
  constructor(
    @inject('IHttpClient') private httpClient: IHttpClient
  ) {}

  async verifyGoogleToken(token: string): Promise<OAuthProfile> {
    try {
      
      const response = await this.httpClient.get(`${config.google.tokenInfoUrl}?access_token=${token}`);
      
      if (response.data.error) {
        throw new Error('Invalid access token');
      }
      
      const userInfoResponse = await this.httpClient.get(`${config.google.userInfoUrl}?access_token=${token}`);
      const userInfo = userInfoResponse.data;
      
      return {
        id: userInfo.id,
        email: userInfo.email,
        name: userInfo.name,
        picture: userInfo.picture,
      };
      
    } catch (error) {
      console.log(error);
      throw new Error('Google token verification failed');
    }
  }
}
