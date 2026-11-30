import { useQueries } from "@tanstack/react-query";
import { moviesApi, useFavorites } from "@/entities";

export const useFavoriteList = () => {
  const {
    data: favorites = [],
    isLoading: isFavoritesLoading,
    isError: isFavoritesError,
  } = useFavorites();

  const contentQueries = useQueries({
    queries: favorites.map(({ contentId, contentType }) =>
      moviesApi.getContentByIdQueryOptions({
        contentId,
        contentType,
      }),
    ),
  });

  const contents = contentQueries
    .map((query) => query.data)
    .filter((content) => content !== undefined);

  const isContentLoading = contentQueries.some((query) => query.isLoading);

  const isContentError = contentQueries.some((query) => query.isError);

  return {
    contents,
    favorites,
    isLoading: isFavoritesLoading || isContentLoading,
    isContentError,
    isFavoritesError,
  };
};
