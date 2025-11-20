import { injectable, inject } from "tsyringe";
import { IHttpClient } from "../../domain/interface/services/IHttpClient";
import { IMoviesListUseCase } from "../interfaces/IMoviesListUseCase";
import { config } from "../../infrastructure/config/config";
import { IFavoriteRepository } from "../../domain/interface/repositories/IFavoriteRepository";

@injectable()
export class MoviesListUseCase implements IMoviesListUseCase {
    constructor(
        @inject("IHttpClient") private _httpClient: IHttpClient,
        @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
    ) { }

    async execute(userId: string | undefined, sessionId: string | undefined, query: string, year?: string, type?: string): Promise<{ movies: any }> {
        const params = new URLSearchParams({
            s: query,
            apikey: config.omdb.apiKey
        });

        if (year) {
            params.append('y', year);
        }

        if (type) {
            params.append('type', type);
        }

        params.append('plot', 'full');

        const url = `${config.omdb.baseUrl}/?${params.toString()}`;

        const response = await this._httpClient.get(url);

        const identifier = userId || sessionId;
        let favorites: string[] = [];
        
        if (identifier) {
            favorites = await this._favoriteRepository.getFavorites(identifier);
        }

        if (response.data.Search && Array.isArray(response.data.Search)) {
            response.data.Search = response.data.Search.map((movie: any) => ({
                ...movie,
                isFavourite: identifier ? favorites.includes(movie.imdbID) : false
            }));
        }

        return {
            movies: response.data
        };
    }
}

