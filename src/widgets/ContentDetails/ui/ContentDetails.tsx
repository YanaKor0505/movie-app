import { type TvDetailDto } from "@/entities";
import { QueryState, type ContentVariant } from "@/shared";
import { useContentDetails } from "../model";
import { MovieOverview } from "./MovieOverview";
import { MovieAdditionalInfo } from "./MovieAdditionalInfo";
import { MovieReviews } from "./MovieReviews";
import { SimilarMovies } from "./SimilarMovies";
import { TvSeasons } from "./TvSeasons";
import { MovieHero } from "./MovieHero";
import styles from "./ContentDetails.module.scss";

type Props = {
  contentId: number;
  contentType: ContentVariant;
};

export const ContentDetails = ({ contentId, contentType }: Props) => {
  const {
    content,
    isError,
    credits,
    trailer,
    reviews,
    isPending,
    movieRatings,
    similarContent,
    hasNextReviewsPage,
    hasNextSimilarPage,
    fetchNextSimilarPage,
    fetchNextReviewsPage,
    isFetchingNextReviewsPage,
    isFetchingNextSimilarPage,
  } = useContentDetails({ contentId, contentType });

  if (isPending) {
    return <QueryState status="loading" />;
  }

  if (isError || !content) {
    return (
      <QueryState status="error" message="Не удалось загрузить информацию" />
    );
  }

  const contentTitle = "title" in content ? content.title : content.name;

  return (
    <div className={styles.wrapper}>
      <MovieHero content={content} trailerKey={trailer?.key} />

      {contentType === "tv" && <TvSeasons content={content as TvDetailDto} />}
      <div className={styles.content}>
        <div className={styles.mainContent}>
          <MovieOverview content={content} contentType={contentType} />
          <MovieReviews
            reviews={reviews ?? []}
            hasNextPage={hasNextReviewsPage}
            onLoadMore={fetchNextReviewsPage}
            isFetchingNextPage={isFetchingNextReviewsPage}
          />
        </div>

        <MovieAdditionalInfo
          content={content}
          contentType={contentType}
          credits={credits}
          ratings={movieRatings}
        />
      </div>

      <SimilarMovies
        content={similarContent ?? []}
        hasNextPage={hasNextSimilarPage}
        contentTitle={contentTitle}
        onLoadMore={fetchNextSimilarPage}
        isFetchingNextPage={isFetchingNextSimilarPage}
      />
    </div>
  );
};
