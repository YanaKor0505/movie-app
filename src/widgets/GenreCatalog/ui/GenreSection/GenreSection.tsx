import { MovieCard, type MovieGenreDto } from "@/entities";
import {
  Slider,
  RouteBuilder,
  useSliderPagination,
  capitalizeFirstLetter,
  MOVIE_CARD_VARIANT,
} from "@/shared";
import { Link } from "react-router-dom";
import { useMoviesByGenre } from "../../model";
import styles from "./GenreSection.module.scss";

type Props = {
  title: string;
  genreId: number;
  genres: MovieGenreDto[];
};

export const GenreSection = ({ title, genreId, genres }: Props) => {
  const {
    movies,
    isError,
    isPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useMoviesByGenre({ genreId });

  const handleSlideChange = useSliderPagination({
    itemsLength: movies?.length ?? 0,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  if (isPending || isError || !movies?.length) {
    return null;
  }

  return (
    <div className={styles.wrapper} id={`genre-${genreId}`}>
      <Link to={RouteBuilder.genre(genreId)} className={styles.title}>
        {capitalizeFirstLetter(title)}
      </Link>

      <Slider
        items={movies}
        getKey={(movie) => movie.id}
        slidesPerView={4}
        breakpoints={{
          0: { slidesPerView: 1 },
          560: { slidesPerView: 2 },
          760: { slidesPerView: 3 },
          1000: { slidesPerView: 4 },
        }}
        spaceBetween={20}
        onSlideChange={handleSlideChange}
        renderSlide={(movie) => {
          const genreNames = (movie.genre_ids ?? [])
            .map((id) => genres.find((genre) => genre.id === id)?.name)
            .filter((name) => name !== undefined);
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              variant={MOVIE_CARD_VARIANT.CATALOG}
              genres={genreNames}
            />
          );
        }}
      />
    </div>
  );
};
