import {
  useContentById,
  useContentCredits,
  useContentReviews,
  useContentVideos,
  useMovieRatings,
  useSimilarContent,
} from "@/entities";

type Props = {
  contentId: number;
  contentType: "movie" | "tv";
};

export const useContentDetails = ({ contentId, contentType }: Props) => {
  // Основная информация о фильме
  const {
    data: content,
    isPending,
    isError,
  } = useContentById({
    contentType,
    contentId,
  });

  // Актёры и съёмочная группа
  const { data: credits } = useContentCredits({
    contentType,
    contentId,
  });

  // Трейлеры и другие видео
  const { data: videos } = useContentVideos({
    contentType,
    contentId,
  });

  const trailer =
    videos?.results.find(
      (video) =>
        video.site === "YouTube" && video.type === "Trailer" && video.official,
    ) ??
    videos?.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );

  // Рецензии
  const {
    data: reviews,
    fetchNextPage: fetchNextReviewsPage,
    hasNextPage: hasNextReviewsPage,
    isFetchingNextPage: isFetchingNextReviewsPage,
  } = useContentReviews({
    contentType,
    contentId,
  });

  // Похожие фильмы
  const {
    data: similarContent,
    fetchNextPage: fetchNextSimilarPage,
    hasNextPage: hasNextSimilarPage,
    isFetchingNextPage: isFetchingNextSimilarPage,
  } = useSimilarContent({
    contentType,
    contentId,
  });

  const { data: movieRatings } = useMovieRatings({
    movieId: contentId,
    enabled: contentType === "movie",
  });

  return {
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
  };
};
