export interface IAddFavoriteUseCase {
  execute(userId: string, movieId: string): Promise<void>;
}

export interface IRemoveFavoriteUseCase {
  execute(userId: string, movieId: string): Promise<void>;
}

export interface IGetFavoritesUseCase {
  execute(userId: string): Promise<{ favorites: string[] }>;
}

export interface ICheckFavoriteUseCase {
  execute(userId: string, movieId: string): Promise<{ isFavorite: boolean }>;
}

