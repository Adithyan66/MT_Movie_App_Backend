import { injectable, inject } from "tsyringe";
import { IMergeFavoritesUseCase } from "../interfaces/IMergeFavoritesUseCase";
import { IFavoriteRepository } from "../../domain/interface/repositories/IFavoriteRepository";

@injectable()
export class MergeFavoritesUseCase implements IMergeFavoritesUseCase {
  constructor(
    @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
  ) {}

  async execute(userId: string, sessionId: string): Promise<void> {
    const sessionFavorites = await this._favoriteRepository.getFavorites(sessionId);
    const userFavorites = await this._favoriteRepository.getFavorites(userId);

    if (sessionFavorites.length === 0) {
      return;
    }

    const userFavoritesSet = new Set(userFavorites);
    const favoritesToAdd = sessionFavorites.filter(movieId => !userFavoritesSet.has(movieId));

    for (const movieId of favoritesToAdd) {
      await this._favoriteRepository.addFavorite(userId, movieId);
    }

    for (const movieId of sessionFavorites) {
      await this._favoriteRepository.removeFavorite(sessionId, movieId);
    }
  }
}

