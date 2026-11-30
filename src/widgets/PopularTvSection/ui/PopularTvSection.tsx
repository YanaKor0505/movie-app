import { MovieCard } from "@/entities";
import { usePopularTvSection } from "../model";
import { RouteBuilder, Slider, useSliderPagination } from "@/shared";
import { Link } from "react-router-dom";
import styles from "./PopularTvSection.module.scss";

export const PopularTvSection = () => {
  const {
    tvShows,
    isError,
    isPending,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = usePopularTvSection();

  const handleSlideChange = useSliderPagination({
    itemsLength: tvShows?.length ?? 0,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  if (isPending || isError || !tvShows?.length) return null;

  return (
    <div className={styles.wrapper}>
      <Link to={RouteBuilder.popularTv()} className={styles.title}>
        Сериалы
      </Link>

      <Slider
        items={tvShows}
        getKey={(tvShow) => tvShow.id}
        slidesPerView={4}
        spaceBetween={20}
        onSlideChange={handleSlideChange}
        renderSlide={(tvShow) => <MovieCard movie={tvShow} variant="catalog" />}
      />
    </div>
  );
};
