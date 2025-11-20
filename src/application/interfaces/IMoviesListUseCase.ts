export interface IMoviesListUseCase {
  execute(userId: string | undefined, sessionId: string | undefined, query: string, year?: string, type?: string): Promise<{ movies: any }>;
}

