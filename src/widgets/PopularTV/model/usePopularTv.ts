import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "@/entities";
import { useInfiniteScroll } from "@/shared";

export const usePopularTv = () => {
  const {
    data: tvShows,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(moviesApi.getPopularTvInfiniteQueryOptions());

  const { cursorRef } = useInfiniteScroll({
    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  return {
    tvShows,
    isError,
    isPending,
    cursorRef,
    isFetchingNextPage,
  };
};
