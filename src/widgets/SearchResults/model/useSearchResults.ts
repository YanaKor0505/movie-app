import { useMoviesSearch } from "@/entities";
import { useInfiniteScroll } from "@/shared";
import { useSearchParams } from "react-router-dom";

export const useSearchResults = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("query")?.trim() ?? "";
  const isValidQuery = query.length >= 2;

  const {
    movies,
    isError,
    isLoading,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useMoviesSearch({ query });

  const { cursorRef } = useInfiniteScroll({
    onLoadMore: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
  });

  return {
    query,
    movies,
    isError,
    isLoading,
    cursorRef,
    hasNextPage,
    isValidQuery,
    isFetchingNextPage,
  };
};
