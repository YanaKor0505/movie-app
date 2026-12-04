import {
  RouteBuilder,
  CONTENT_VARIANT,
  MOVIE_CARD_VARIANT,
  type MovieCardVariant,
  IMAGE_SIZE,
} from "@/shared";
import type { Content, TvDetailDto, TvDto } from "../types";

const isTvContent = (content: Content): content is TvDto | TvDetailDto => {
  return "name" in content || "original_name" in content;
};

export const getMovieCardData = (movie: Content, variant: MovieCardVariant) => {
  const { id, poster_path, backdrop_path, vote_average } = movie;

  const isTv = isTvContent(movie);

  const displayTitle = isTv
    ? (movie.name ?? movie.original_name ?? "Без названия")
    : (movie.title ?? movie.original_title ?? "Без названия");

  const isBackdrop =
    variant === MOVIE_CARD_VARIANT.CATALOG && Boolean(backdrop_path);

  const imageSize = isBackdrop ? IMAGE_SIZE.BACKDROP : IMAGE_SIZE.POSTER;

  const imagePath =
    variant === MOVIE_CARD_VARIANT.CATALOG
      ? backdrop_path || poster_path
      : poster_path;

  const detailPath = isTv
    ? RouteBuilder.tvDetail(id)
    : RouteBuilder.movieDetail(id);

  return {
    id,
    displayTitle,
    imagePath,
    imageWidth: imageSize.WIDTH,
    imageHeight: imageSize.HEIGHT,
    voteAverage: vote_average,
    contentType: isTv ? CONTENT_VARIANT.TV : CONTENT_VARIANT.MOVIE,
    detailPath,
  };
};
