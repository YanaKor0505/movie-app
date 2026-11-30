import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "@/entities";
import { useInfiniteScroll } from "@/shared";

export const usePopularMovies = () => {
  const {
    data: movies,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(moviesApi.getPopularMoviesInfiniteQueryOptions());

  const { cursorRef } = useInfiniteScroll({
    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  return {
    movies,
    isError,
    isPending,
    cursorRef,
    isFetchingNextPage,
  };
};
