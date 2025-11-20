
import { injectable, inject } from "tsyringe";
import { IGetFavoritesUseCase } from "../interfaces/IFavoriteUseCase";
import { IFavoriteRepository } from "../../domain/interface/repositories/IFavoriteRepository";
import { IHttpClient } from "../../domain/interface/services/IHttpClient";
import { config } from "../../infrastructure/config/config";

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

@injectable()
export class GetFavoritesUseCase implements IGetFavoritesUseCase {
    constructor(
        @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository,
        @inject("IHttpClient") private _httpClient: IHttpClient
    ) { }

    async execute(
        userId: string,
        page = 1,
        perPage = DEFAULT_PAGE_SIZE
    ): Promise<{ favorites: any[]; pagination: { page: number; perPage: number; totalResults: number; totalPages: number } }> {
        const normalizedPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
        const normalizedPerPage = Number.isFinite(perPage) && perPage > 0
            ? Math.min(Math.floor(perPage), MAX_PAGE_SIZE)
            : DEFAULT_PAGE_SIZE;

        const favoriteMovieIds = await this._favoriteRepository.getFavorites(userId);
        const totalResults = favoriteMovieIds.length;
        const totalPages = totalResults ? Math.ceil(totalResults / normalizedPerPage) : 0;

        if (favoriteMovieIds.length === 0) {
            return {
                favorites: [],
                pagination: {
                    page: normalizedPage,
                    perPage: normalizedPerPage,
                    totalResults,
                    totalPages
                }
            };
        }

        const startIndex = (normalizedPage - 1) * normalizedPerPage;
        const pagedIds = favoriteMovieIds.slice(startIndex, startIndex + normalizedPerPage);

        const moviePromises = pagedIds.map(async (movieId: string) => {
            try {
                const url = `${config.omdb.baseUrl}/?i=${movieId}&apikey=${config.omdb.apiKey}`;
                const response = await this._httpClient.get(url);

                if (response.data && response.data.Response === "True") {
                    return {
                        Title: response.data.Title,
                        Year: response.data.Year,
                        Poster: response.data.Poster,
                        imdbID: response.data.imdbID,
                        isFavourite: true
                    };
                }
                return null;
            } catch (error) {
                console.error(`Error fetching movie ${movieId}:`, error);
                return null;
            }
        });

        const movies = await Promise.all(moviePromises);
        const validMovies = movies.filter((movie) => movie !== null);

        return {
            favorites: validMovies,
            pagination: {
                page: normalizedPage,
                perPage: normalizedPerPage,
                totalResults,
                totalPages
            }
        };
    }
}

