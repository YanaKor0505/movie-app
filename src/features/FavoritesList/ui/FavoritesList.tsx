import { MovieCard } from "@/entities";
import {
  CatalogLayout,
  CONTENT_VARIANT,
  MOVIE_CARD_VARIANT,
  QueryState,
} from "@/shared";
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
          key={`${content.id}-${"title" in content ? CONTENT_VARIANT.MOVIE : CONTENT_VARIANT.TV}`}
        >
          <MovieCard movie={content} variant={MOVIE_CARD_VARIANT.CATALOG} />
        </article>
      ))}
    </CatalogLayout>
  );
};
