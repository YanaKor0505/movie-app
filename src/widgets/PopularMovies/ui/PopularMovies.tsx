import { MovieCard } from "@/entities";
import { CatalogLayout, MOVIE_CARD_VARIANT, QueryState } from "@/shared";
import { usePopularMovies } from "../model";

export const PopularMovies = () => {
  const { movies, isError, isPending, cursorRef, isFetchingNextPage } =
    usePopularMovies();

  if (isPending) {
    return <QueryState status="loading" />;
  }

  if (isError) {
    return <QueryState status="error" message="Ошибка загрузки фильмов" />;
  }

  return (
    <CatalogLayout
      title="Популярные фильмы"
      cursorRef={cursorRef}
      isFetchingNextPage={isFetchingNextPage}
    >
      {movies?.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          variant={MOVIE_CARD_VARIANT.CATALOG}
        />
      ))}
    </CatalogLayout>
  );
};
