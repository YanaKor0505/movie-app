import { MovieCard } from "@/entities";
import { CatalogLayout, MOVIE_CARD_VARIANT, QueryState } from "@/shared";
import { useSearchResults } from "../model";
import styles from "./SearchResults.module.scss";

export const SearchResults = () => {
  const {
    query,
    movies,
    isError,
    isLoading,
    cursorRef,
    hasNextPage,
    isValidQuery,
    isFetchingNextPage,
  } = useSearchResults();

  if (!isValidQuery) {
    return (
      <div className={styles.messagePage}>
        <h1 className={styles.title}>Поиск</h1>
        <QueryState
          status="empty"
          message="Введите название фильма или сериала."
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.messagePage}>
        <h1 className={styles.title}>
          Результаты поиска: <span>{query}</span>
        </h1>
        <QueryState status="loading" loaderSize={32} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.messagePage}>
        <h1 className={styles.title}>
          Результаты поиска: <span>{query}</span>
        </h1>
        <QueryState
          status="error"
          message="Не удалось загрузить результаты. Попробуйте ещё раз."
        />
      </div>
    );
  }

  return (
    <CatalogLayout
      title={
        <>
          Результаты поиска: <span>{query}</span>
        </>
      }
      cursorRef={cursorRef}
      isFetchingNextPage={isFetchingNextPage}
      footer={
        !hasNextPage && movies.length > 0 ? (
          <p className={styles.endMessage}>Вы посмотрели все результаты</p>
        ) : null
      }
    >
      {movies.length === 0 ? (
        <p className={styles.message}>По вашему запросу ничего не найдено.</p>
      ) : (
        movies.map((movie) => (
          <MovieCard
            key={`${movie.media_type}-${movie.id}`}
            movie={movie}
            variant={MOVIE_CARD_VARIANT.CATALOG}
          />
        ))
      )}
    </CatalogLayout>
  );
};
