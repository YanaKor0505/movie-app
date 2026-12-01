import { Slider, useSliderPagination } from "@/shared";
import { MovieCard, type ContentDto } from "@/entities";
import styles from "./SimilarMovies.module.scss";

type Props = {
  content: ContentDto[];
  hasNextPage: boolean;
  contentTitle: string;
  onLoadMore: () => void;
  isFetchingNextPage: boolean;
};

export const SimilarMovies = ({
  content,
  hasNextPage,
  contentTitle,
  onLoadMore,
  isFetchingNextPage,
}: Props) => {
  const handleSlideChange = useSliderPagination({
    itemsLength: content.length,
    hasNextPage,
    isFetchingNextPage,
    onLoadMore,
  });

  if (!content.length) return null;

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Если вам понравился "{contentTitle}"</h2>

      <Slider
        items={content}
        getKey={(item) => item.id}
        slidesPerView={4}
        spaceBetween={20}
        renderSlide={(item) => <MovieCard movie={item} variant="catalog" />}
        onSlideChange={handleSlideChange}
      />
    </div>
  );
};
