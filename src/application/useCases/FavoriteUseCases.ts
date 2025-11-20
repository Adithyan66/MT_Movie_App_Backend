import { injectable, inject } from "tsyringe";
import {
  IAddFavoriteUseCase,
  IRemoveFavoriteUseCase,
  IGetFavoritesUseCase,
  ICheckFavoriteUseCase,
} from "../interfaces/IFavoriteUseCase";
import { IFavoriteRepository } from "../../domain/interface/repositories/IFavoriteRepository";

@injectable()
export class AddFavoriteUseCase implements IAddFavoriteUseCase {
  constructor(
    @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
  ) {}

  async execute(userId: string, movieId: string): Promise<void> {
    await this._favoriteRepository.addFavorite(userId, movieId);
  }
}

@injectable()
export class RemoveFavoriteUseCase implements IRemoveFavoriteUseCase {
  constructor(
    @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
  ) {}

  async execute(userId: string, movieId: string): Promise<void> {
    await this._favoriteRepository.removeFavorite(userId, movieId);
  }
}

@injectable()
export class GetFavoritesUseCase implements IGetFavoritesUseCase {
  constructor(
    @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
  ) {}

  async execute(userId: string): Promise<{ favorites: string[] }> {
    const favorites = await this._favoriteRepository.getFavorites(userId);
    return { favorites };
  }
}

@injectable()
export class CheckFavoriteUseCase implements ICheckFavoriteUseCase {
  constructor(
    @inject("IFavoriteRepository") private _favoriteRepository: IFavoriteRepository
  ) {}

  async execute(userId: string, movieId: string): Promise<{ isFavorite: boolean }> {
    const isFavorite = await this._favoriteRepository.isFavorite(userId, movieId);
    return { isFavorite };
  }
}

