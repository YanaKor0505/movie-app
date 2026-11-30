import styles from "./FavoritesEmpty.module.scss";

export const FavoritesEmpty = () => {
  return (
    <div className={styles.empty}>
      <h1 className={styles.title}>Избранное</h1>

      <p className={styles.emptyText}>
        Здесь пока нет фильмов. Добавляй понравившиеся фильмы в избранное
      </p>
    </div>
  );
};
