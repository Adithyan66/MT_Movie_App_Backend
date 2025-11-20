interface MoviesPagination {
  page: number;
  perPage: number;
  totalResults: number;
  totalPages: number;
}

export interface IMoviesListUseCase {
  execute(
    userId: string | undefined,
    sessionId: string | undefined,
    query: string,
    year?: string,
    type?: string,
    page?: number
  ): Promise<{ movies: any[]; pagination: MoviesPagination }>;
}

