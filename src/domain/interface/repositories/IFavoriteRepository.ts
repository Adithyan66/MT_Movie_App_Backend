export interface IFavoriteRepository {
  addFavorite(userId: string, movieId: string, movieData?: any): Promise<void>;
  removeFavorite(userId: string, movieId: string): Promise<void>;
  getFavorites(userId: string): Promise<string[]>;
  isFavorite(userId: string, movieId: string): Promise<boolean>;
}

