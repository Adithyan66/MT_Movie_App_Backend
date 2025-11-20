import { injectable } from 'tsyringe';
import { IFavoriteRepository } from '../../../domain/interface/repositories/IFavoriteRepository';
import * as fs from 'fs/promises';
import * as path from 'path';

interface FavoritesData {
  [userId: string]: string[];
}

@injectable()
export class FileFavoriteRepository implements IFavoriteRepository {
  private readonly favoritesFilePath: string;

  constructor() {
    const dataDir = path.join(process.cwd(), 'data');
    this.favoritesFilePath = path.join(dataDir, 'favorites.json');
    this.ensureDataDirectoryExists();
  }

  private async ensureDataDirectoryExists(): Promise<void> {
    const dataDir = path.dirname(this.favoritesFilePath);
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
    }
  }

  private async readFavoritesFile(): Promise<FavoritesData> {
    try {
      const fileContent = await fs.readFile(this.favoritesFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      return this.normalizeFavoritesData(data);
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        return {};
      }
      throw error;
    }
  }

  private normalizeFavoritesData(data: any): FavoritesData {
    const normalized: FavoritesData = {};
    
    for (const [userId, favorites] of Object.entries(data)) {
      if (Array.isArray(favorites)) {
        normalized[userId] = favorites.map((item: any) => {
          if (typeof item === 'string') {
            return item;
          }
          if (typeof item === 'object' && item !== null && item.movieId) {
            return item.movieId;
          }
          return String(item);
        }).filter((id: string) => id);
      }
    }
    
    return normalized;
  }

  private async writeFavoritesFile(favorites: FavoritesData): Promise<void> {
    await fs.writeFile(
      this.favoritesFilePath,
      JSON.stringify(favorites, null, 2),
      'utf-8'
    );
  }

  async addFavorite(userId: string, movieId: string, movieData?: any): Promise<void> {
    const favorites = await this.readFavoritesFile();
    
    if (!favorites[userId]) {
      favorites[userId] = [];
    }

    if (!favorites[userId].includes(movieId)) {
      favorites[userId].push(movieId);
      await this.writeFavoritesFile(favorites);
    }
  }

  async removeFavorite(userId: string, movieId: string): Promise<void> {
    
    const favorites = await this.readFavoritesFile();
    
    if (favorites[userId]) {
      favorites[userId] = favorites[userId].filter(id => id !== movieId);
      await this.writeFavoritesFile(favorites);
    }
  }

  async getFavorites(userId: string): Promise<string[]> {
    const favorites = await this.readFavoritesFile();
    return favorites[userId] || [];
  }

  async isFavorite(userId: string, movieId: string): Promise<boolean> {
    const favorites = await this.readFavoritesFile();
    return favorites[userId]?.includes(movieId) || false;
  }
}

