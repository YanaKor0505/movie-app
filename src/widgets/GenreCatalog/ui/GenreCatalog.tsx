import { useGenreMovies } from "../model";
import { QueryState } from "@/shared";
import { GenreSection } from "./GenreSection";
import styles from "./GenreCatalog.module.scss";

export const GenreCatalog = () => {
  const {
    genres,
    isError,
    isPending,
    showAllGenres,
    displayedGenres,
    setShowAllGenres,
  } = useGenreMovies();

  if (isPending && !genres?.length) {
    return null;
  }

  if (isError) {
    return <QueryState status="error" message="Ошибка загрузки жанров" />;
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Каталог фильмов</h1>

      {genres &&
        displayedGenres?.map((genre) => (
          <GenreSection
            key={genre.id}
            title={genre.name}
            genreId={genre.id}
            genres={genres}
          />
        ))}

      <button
        type="button"
        className={styles.btn}
        onClick={() => setShowAllGenres((prev) => !prev)}
      >
        {showAllGenres ? "Скрыть остальные жанры" : "Посмотреть всё"}
      </button>
    </div>
  );
};
