import { injectable, inject } from "tsyringe";
import { IHttpClient } from "../../domain/interface/services/IHttpClient";
import { IMoviesListUseCase } from "../interfaces/IMoviesListUseCase";
import { config } from "../../infrastructure/config/config";
import { IFavoriteRepository } from "../../domain/interface/repositories/IFavoriteRepository";

const RESULTS_PER_PAGE = 20;
const OMDB_PAGE_SIZE = 10;
const OMDB_MAX_PAGE = 100;

@injectable()
export class MoviesListUseCase implements IMoviesListUseCase {
    constructor(
        @inject("IHttpClient") private _httpClient: IHttpClient,
        @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
    ) { }

    async execute(
        userId: string | undefined,
        sessionId: string | undefined,
        query: string,
        year?: string,
        type?: string,
        page = 1
    ): Promise<{ movies: any[]; pagination: { page: number; perPage: number; totalResults: number; totalPages: number } }> {
        const normalizedPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
        const omdbPagesToFetch = Math.ceil(RESULTS_PER_PAGE / OMDB_PAGE_SIZE);
        const startOmdbPage = (normalizedPage - 1) * omdbPagesToFetch + 1;

        const identifier = userId || sessionId;
        let favorites: string[] = [];

        if (identifier) {
            favorites = await this._favoriteRepository.getFavorites(identifier);
        }

        let aggregatedMovies: any[] = [];
        let totalResults = 0;

        for (let offset = 0; offset < omdbPagesToFetch; offset++) {
            const currentOmdbPage = startOmdbPage + offset;

            if (currentOmdbPage > OMDB_MAX_PAGE) {
                break;
            }

            const params = new URLSearchParams({
                s: query,
                apikey: config.omdb.apiKey,
                plot: 'full',
                page: currentOmdbPage.toString()
            });

            if (year) {
                params.append('y', year);
            }

            if (type) {
                params.append('type', type);
            }

            const url = `${config.omdb.baseUrl}/?${params.toString()}`;
            const response = await this._httpClient.get(url);
            const data = response.data;

            if (!totalResults && data?.totalResults) {
                const parsedTotal = parseInt(data.totalResults, 10);
                totalResults = Number.isNaN(parsedTotal) ? 0 : parsedTotal;
            }

            if (data?.Response === "True" && Array.isArray(data.Search)) {
                aggregatedMovies = aggregatedMovies.concat(data.Search);
            } else {
                break;
            }

            if (aggregatedMovies.length >= RESULTS_PER_PAGE) {
                break;
            }
        }

        aggregatedMovies = aggregatedMovies.slice(0, RESULTS_PER_PAGE);

        const moviesWithFavorites = aggregatedMovies.map((movie: any) => ({
            ...movie,
            isFavourite: identifier ? favorites.includes(movie.imdbID) : false
        }));

        const effectiveTotal = totalResults || aggregatedMovies.length;
        const totalPages = effectiveTotal ? Math.ceil(effectiveTotal / RESULTS_PER_PAGE) : 0;

        return {
            movies: moviesWithFavorites,
            pagination: {
                page: normalizedPage,
                perPage: RESULTS_PER_PAGE,
                totalResults: effectiveTotal,
                totalPages
            }
        };
    }
}

