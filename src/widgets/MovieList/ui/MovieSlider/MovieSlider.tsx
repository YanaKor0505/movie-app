import { Slider, useSliderPagination } from "@/shared";
import { MovieCard, type MovieDto } from "@/entities";
import styles from "./MovieSlider.module.scss";

type MovieSliderProps = {
  hasNextPage: boolean;
  movies: MovieDto[];
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
};

export const MovieSlider = ({
  hasNextPage,
  movies,
  fetchNextPage,
  isFetchingNextPage,
}: MovieSliderProps) => {
  const handleSlideChange = useSliderPagination({
    itemsLength: movies.length,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  return (
    <Slider
      items={movies}
      getKey={(movie) => movie.id}
      renderSlide={(movie) => (
        <div className={styles.slide}>
          <MovieCard movie={movie} loading="eager" />
        </div>
      )}
      slidesPerView={3}
      spaceBetween={-40}
      centeredSlides
      slideToClickedSlide
      loop
      speed={600}
      onSlideChange={handleSlideChange}
      className={styles.swiper}
    />
  );
};
