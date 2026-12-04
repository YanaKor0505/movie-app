import { moviesApi } from "@/entities";
import { CONTENT_VARIANT, useInfiniteScroll } from "@/shared";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

type Props = {
  genreId: number;
};

export const useGenrePage = ({ genreId }: Props) => {
  const genresQuery = useQuery(
    moviesApi.getContentGenresQueryOptions({
      contentType: CONTENT_VARIANT.MOVIE,
    }),
  );

  const moviesQuery = useInfiniteQuery(
    moviesApi.getContentByGenreInfiniteQueryOptions({
      contentType: CONTENT_VARIANT.MOVIE,
      genreId,
    }),
  );

  const {
    isError,
    isPending,
    data: movies,
    fetchNextPage,
    isFetchingNextPage,
  } = moviesQuery;

  const genre = genresQuery.data?.find((item) => item.id === genreId);

  const { cursorRef } = useInfiniteScroll({
    onLoadMore: () => {
      fetchNextPage();
    },
  });

  return {
    genre,
    movies,
    isError,
    cursorRef,
    isPending,
    genresQuery,
    isFetchingNextPage,
  };
};
