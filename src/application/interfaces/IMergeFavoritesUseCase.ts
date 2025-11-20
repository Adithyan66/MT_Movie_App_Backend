export interface IMergeFavoritesUseCase {
  execute(userId: string, sessionId: string): Promise<void>;
}

