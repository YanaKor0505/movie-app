import { MovieCard } from "@/entities";
import { CatalogLayout, QueryState } from "@/shared";
import { useFavoriteList } from "../model";
import { FavoritesEmpty } from "./FavoritesEmpty";
import styles from "./FavoritesList.module.scss";

export const FavoriteList = () => {
  const { contents, favorites, isLoading, isContentError, isFavoritesError } =
    useFavoriteList();

  if (isLoading) {
    return <QueryState status="loading" />;
  }

  if (isFavoritesError) {
    return (
      <QueryState status="error" message="Не удалось загрузить избранное." />
    );
  }

  if (favorites.length === 0) {
    return <FavoritesEmpty />;
  }

  return (
    <CatalogLayout title="Избранное">
      {isContentError && (
        <p className={styles.message}>Некоторые фильмы не удалось загрузить.</p>
      )}

      {contents.map((content) => (
        <article
          className={styles.card}
          key={`${content.id}-${"title" in content ? "movie" : "tv"}`}
        >
          <MovieCard movie={content} variant="catalog" />
        </article>
      ))}
    </CatalogLayout>
  );
};
