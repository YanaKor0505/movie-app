import type { ContentReviewDto } from "@/entities";
import { ReviewItem } from "./ReviewItem";
import { useState } from "react";
import styles from "./MovieReviews.module.scss";

type Props = {
  reviews: ContentReviewDto[];
  hasNextPage: boolean;
  onLoadMore: () => Promise<unknown>;
  isFetchingNextPage: boolean;
};

export const MovieReviews = ({
  reviews,
  hasNextPage,
  onLoadMore,
  isFetchingNextPage,
}: Props) => {
  const [visibleCount, setVisibleCount] = useState(3);
  const visibleReviews = reviews.slice(0, visibleCount);

  const handleShowMore = async () => {
    if (visibleCount < reviews.length) {
      setVisibleCount((count) => count + 3);
      return;
    }

    if (hasNextPage && !isFetchingNextPage) {
      const result = await onLoadMore();

      if (result) {
        setVisibleCount((count) => count + 3);
      }
    }
  };

  return (
    <div className={styles.reviews}>
      <h2 className={styles.title}>
        Рецензии
        <span className={styles.count}>{reviews.length}</span>
      </h2>

      {reviews.length > 0 ? (
        <div className={styles.list}>
          {visibleReviews.map((review) => (
            <ReviewItem key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Пока нет рецензий на этот фильм.</p>
      )}

      <div className={styles.btnContainer}>
        {(visibleCount < reviews.length || hasNextPage) && (
          <button
            type="button"
            onClick={handleShowMore}
            disabled={isFetchingNextPage}
            className={styles.loadMoreButton}
          >
            {isFetchingNextPage ? "Загрузка..." : "Показать ещё"}
          </button>
        )}

        {visibleCount > 3 && (
          <button
            type="button"
            className={styles.hideButton}
            onClick={() => setVisibleCount(3)}
          >
            Скрыть
          </button>
        )}
      </div>
    </div>
  );
};
