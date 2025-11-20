export interface IAddFavoriteUseCase {
  execute(userId: string, movieId: string): Promise<void>;
}

export interface IRemoveFavoriteUseCase {
  execute(userId: string, movieId: string): Promise<void>;
}

interface FavoritesPagination {
  page: number;
  perPage: number;
  totalResults: number;
  totalPages: number;
}

export interface IGetFavoritesUseCase {
  execute(userId: string, page?: number, perPage?: number): Promise<{ favorites: any[]; pagination: FavoritesPagination }>;
}


