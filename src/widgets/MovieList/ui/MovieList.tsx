import { Link } from "react-router-dom";
import { useMoviesPopularList } from "../model";
import { QueryState, RouteBuilder } from "@/shared";
import { MovieSlider } from "./MovieSlider";
import styles from "./MovieList.module.scss";

export const MovieList = () => {
  const {
    error,
    isPending,
    hasNextPage,
    fetchNextPage,
    movieListPopular,
    isFetchingNextPage,
  } = useMoviesPopularList();

  if (isPending) {
    return <QueryState status="loading" minHeight={300} loaderSize={70} />;
  }

  if (error) {
    return <QueryState status="error" message="Что-то пошло не так" />;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Самые сочные премьеры кино — у вас дома
        </h1>
        <p className={styles.subtitle}>
          Ежедневно пополняемая библиотека с лучшими фильмами и сериалами — в
          дубляже и оригинале. Целый месяц бесплатно!
        </p>
        <Link className={styles.btn} to={RouteBuilder.popularMovies()}>
          Смотреть бесплатно
        </Link>
      </div>

      {movieListPopular?.length ? (
        <div className={styles.slider}>
          <MovieSlider
            hasNextPage={hasNextPage}
            movies={movieListPopular}
            fetchNextPage={fetchNextPage}
            isFetchingNextPage={isFetchingNextPage}
          />
        </div>
      ) : (
        <p>Фильм не найден</p>
      )}
    </div>
  );
};
