import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "@/entities";

export const usePopularTvSection = () => {
  const {
    data: tvShows,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(moviesApi.getPopularTvInfiniteQueryOptions());

  return {
    tvShows,
    isError,
    isPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  };
};
