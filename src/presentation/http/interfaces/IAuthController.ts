




import { IHttpRequest } from "./IHttpRequest";
import { IHttpResponse } from "./IHttpResponse";


export interface IAuthController {
  googleLogin(httpRequest: IHttpRequest): Promise<IHttpResponse>;
}
