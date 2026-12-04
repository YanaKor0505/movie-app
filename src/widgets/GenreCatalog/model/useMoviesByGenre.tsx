import { moviesApi } from "@/entities";
import { CONTENT_VARIANT } from "@/shared";
import { useInfiniteQuery } from "@tanstack/react-query";

type Props = {
  genreId: number;
};

export const useMoviesByGenre = ({ genreId }: Props) => {
  const {
    data: movies,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(
    moviesApi.getContentByGenreInfiniteQueryOptions({
      contentType: CONTENT_VARIANT.MOVIE,
      genreId,
    }),
  );

  return {
    movies,
    isError,
    isPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  };
};
