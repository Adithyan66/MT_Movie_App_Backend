import { LoginUserResponse } from "../dto/LoginUserResponse";


export interface IGoogleOAuthUseCase {
    execute(token: string): Promise<LoginUserResponse>;
}