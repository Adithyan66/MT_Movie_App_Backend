

export class LoginUserResponse {
    constructor(
        public user: {
            id:string;
            userName: string;
            email: string;
            profilePicUrl?: string;
            accessToken: string,
            refreshToken: string
        }
    ) { }
}
