
export interface OAuthProfile {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

export interface IOAuthService {
  verifyGoogleToken(token: string): Promise<OAuthProfile>;
}
