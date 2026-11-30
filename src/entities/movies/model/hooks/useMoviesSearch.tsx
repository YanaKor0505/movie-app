import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";
import type { MultiSearchContentDto } from "../types";

export const useMoviesSearch = ({ query }: { query: string }) => {
  const normalizedQuery = query.trim();

  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery(
    moviesApi.getSearchMoviesInfiniteQueryOptions({
      query: normalizedQuery,
    }),
  );

  const movies =
    data?.filter(
      (item): item is MultiSearchContentDto =>
        item.media_type === "movie" || item.media_type === "tv",
    ) ?? [];

  return {
    movies,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  };
};
