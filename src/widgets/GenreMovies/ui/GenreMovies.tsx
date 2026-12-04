import { MovieCard } from "@/entities";
import {
  capitalizeFirstLetter,
  CatalogLayout,
  MOVIE_CARD_VARIANT,
  QueryState,
} from "@/shared";
import { useGenrePage } from "../model";

type Props = {
  genreId: number;
};

export const GenreMovies = ({ genreId }: Props) => {
  const {
    genre,
    movies,
    isError,
    cursorRef,
    isPending,
    genresQuery,
    isFetchingNextPage,
  } = useGenrePage({ genreId });

  if (genresQuery.isPending || isPending) {
    return <QueryState status="loading" />;
  }

  if (genresQuery.isError || isError) {
    return <QueryState status="error" message="Ошибка загрузки фильмов" />;
  }

  if (!genre) {
    return <QueryState status="empty" message="Жанр не найден" />;
  }

  return (
    <CatalogLayout
      title={capitalizeFirstLetter(genre.name)}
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
