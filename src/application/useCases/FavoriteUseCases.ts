import { injectable, inject } from "tsyringe";
import {
  IAddFavoriteUseCase,
  IRemoveFavoriteUseCase,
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
