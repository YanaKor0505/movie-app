import { useInfiniteQuery } from "@tanstack/react-query";
import { moviesApi } from "../../api";

import type { MultiSearchContentDto } from "../types";
import { CONTENT_VARIANT } from "@/shared";

export const useMoviesSearch = ({ query }: { query: string }) => {
  const normalizedQuery = query.trim();

  const {
    data,
    isError,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(
    moviesApi.getSearchMoviesInfiniteQueryOptions({
      query: normalizedQuery,
    }),
  );

  const movies =
    data?.filter(
      (item): item is MultiSearchContentDto =>
        item.media_type === CONTENT_VARIANT.MOVIE ||
        item.media_type === CONTENT_VARIANT.TV,
    ) ?? [];

  return {
    movies,
    isError,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  };
};
