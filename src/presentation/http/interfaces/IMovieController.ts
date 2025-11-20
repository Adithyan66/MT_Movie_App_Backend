import { IHttpRequest } from "./IHttpRequest";
import { IHttpResponse } from "./IHttpResponse";

export interface IMovieController {
  searchMovies(httpRequest: IHttpRequest): Promise<IHttpResponse>;
  addFavorite(httpRequest: IHttpRequest): Promise<IHttpResponse>;
  removeFavorite(httpRequest: IHttpRequest): Promise<IHttpResponse>;
  getFavorites(httpRequest: IHttpRequest): Promise<IHttpResponse>;
  checkFavorite(httpRequest: IHttpRequest): Promise<IHttpResponse>;
}

