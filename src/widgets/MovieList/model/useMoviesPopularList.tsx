import { moviesApi } from "@/entities";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useMoviesPopularList() {
  const {
    data: movieListPopular,
    error,
    isPending,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    ...moviesApi.getPopularMoviesInfiniteQueryOptions(),
  });

  return {
    error,
    isPending,
    hasNextPage,
    fetchNextPage,
    movieListPopular,
    isFetchingNextPage,
  };
}
