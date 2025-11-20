import { inject, injectable } from "tsyringe";
import { IMovieController } from "../interfaces/IMovieController";
import { IHttpRequest } from "../interfaces/IHttpRequest";
import { HttpResponse } from "../helper/HttpResponse";
import { buildResponse } from "../../../infrastructure/utils/responseBuilder";
import { HTTP_STATUS } from "../../../shared/constants/httpStatus";
import { BadRequestError } from "../../../application/errors/AppErrors";
import { IMoviesListUseCase } from "../../../application/interfaces/IMoviesListUseCase";
import {
  IAddFavoriteUseCase,
  IRemoveFavoriteUseCase,
  IGetFavoritesUseCase,
} from "../../../application/interfaces/IFavoriteUseCase";

@injectable()
export class MovieController implements IMovieController {
  constructor(
    @inject("IMoviesListUseCase") private _moviesListUsecase: IMoviesListUseCase,
    @inject("IAddFavoriteUseCase") private _addFavoriteUseCase: IAddFavoriteUseCase,
    @inject("IRemoveFavoriteUseCase") private _removeFavoriteUseCase: IRemoveFavoriteUseCase,
    @inject("IGetFavoritesUseCase") private _getFavoritesUseCase: IGetFavoritesUseCase,
  ) {}

  searchMovies = async (httpRequest: IHttpRequest) => {
    const userId = httpRequest.user || undefined;
    const sessionId = httpRequest.sessionId || undefined;
    const { query, year, type, page } = httpRequest.query as {
      query?: string;
      year?: string;
      type?: string;
      page?: string;
    };

    if (!query) {
      throw new BadRequestError("Query parameter is required");
    }

    const currentPage = page ? Number(page) : 1;

    const { movies, pagination } = await this._moviesListUsecase.execute(
      userId,
      sessionId,
      query,
      year,
      type,
      currentPage
    );

    return new HttpResponse(HTTP_STATUS.OK, {
      ...buildResponse(true, "movies list fetched succesfully", { movies, pagination }),
    });
  };

  addFavorite = async (httpRequest: IHttpRequest) => {
    const userId = httpRequest.user;
    const sessionId = httpRequest.sessionId;

    if (!userId && !sessionId) {
      throw new BadRequestError("Session ID is required");
    }

    const identifier = userId || sessionId!;
    const { movieId } = httpRequest.query as { movieId?: string };

    if (!movieId) {
      throw new BadRequestError("movieId is required");
    }

    await this._addFavoriteUseCase.execute(identifier, movieId);

    return new HttpResponse(HTTP_STATUS.OK, {
      ...buildResponse(true, "Movie added to favorites", {}),
    });
  };

  removeFavorite = async (httpRequest: IHttpRequest) => {
    const userId = httpRequest.user;
    const sessionId = httpRequest.sessionId;

    if (!userId && !sessionId) {
      throw new BadRequestError("Session ID is required");
    }

    const identifier = userId || sessionId!;
    const { movieId } = httpRequest.query as { movieId?: string };

    if (!movieId) {
      throw new BadRequestError("movieId is required");
    }

    await this._removeFavoriteUseCase.execute(identifier, movieId);

    return new HttpResponse(HTTP_STATUS.OK, {
      ...buildResponse(true, "Movie removed from favorites", {}),
    });
  };

  getFavorites = async (httpRequest: IHttpRequest) => {
    const userId = httpRequest.user;
    const sessionId = httpRequest.sessionId;

    if (!userId && !sessionId) {
      throw new BadRequestError("Session ID is required");
    }

    const identifier = userId || sessionId!;
    const { page, perPage } = httpRequest.query as {
      page?: string;
      perPage?: string;
    };

    const currentPage = page ? Number(page) : 1;
    const limit = perPage ? Number(perPage) : undefined;

    const { favorites, pagination } = await this._getFavoritesUseCase.execute(identifier, currentPage, limit);

    return new HttpResponse(HTTP_STATUS.OK, {
      ...buildResponse(true, "Favorites fetched successfully", { favorites, pagination }),
    });
  };

}