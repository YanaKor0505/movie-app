import { Link } from "react-router-dom";
import { MovieCard, type Movie } from "@/entities";
import { CONTENT_VARIANT, QueryState } from "@/shared";
import styles from "../../MovieSearch.module.scss";

type Props = {
  movies: Movie[];
  onClose: () => void;
  isError: boolean;
  isLoading: boolean;
  searchPageUrl: string;
  isSearchActive: boolean;
};

export const SearchPreview = ({
  movies,
  onClose,
  isError,
  isLoading,
  searchPageUrl,
  isSearchActive,
}: Props) => {
  return (
    <>
      <div className={styles.resultsHeading}>
        {isSearchActive ? (
          <Link
            to={searchPageUrl}
            onClick={onClose}
            className={styles.allResults}
          >
            Все результаты <span>›</span>
          </Link>
        ) : (
          <h2>Часто ищут</h2>
        )}
      </div>

      {isLoading && (
        <QueryState status="loading" loaderSize={24} minHeight={80} />
      )}

      {isError && (
        <QueryState
          status="error"
          message="Не удалось загрузить результаты. Попробуйте ещё раз."
          minHeight={80}
        />
      )}

      {!isLoading && !isError && movies.length > 0 && (
        <div className={styles.movieGrid}>
          {movies.map((movie) => (
            <MovieCard
              key={`${"media_type" in movie ? movie.media_type : CONTENT_VARIANT.MOVIE}-${movie.id}`}
              movie={movie}
              variant="search"
              onClick={onClose}
            />
          ))}
        </div>
      )}

      {!isLoading && !isError && movies.length === 0 && (
        <p className={styles.message}>
          {isSearchActive ? "Ничего не найдено" : "Пока нет популярных фильмов"}
        </p>
      )}
    </>
  );
};
