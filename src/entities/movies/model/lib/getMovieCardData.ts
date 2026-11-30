import { RouteBuilder } from "@/shared";
import type { Content, TvDetailDto, TvDto } from "../types";

const isTvContent = (content: Content): content is TvDto | TvDetailDto => {
  return "name" in content || "original_name" in content;
};

export const getMovieCardData = (
  movie: Content,
  variant: "slider" | "catalog" | "search",
) => {
  const { id, poster_path, backdrop_path, vote_average } = movie;

  const isTv = isTvContent(movie);

  const displayTitle = isTv
    ? (movie.name ?? movie.original_name ?? "Без названия")
    : (movie.title ?? movie.original_title ?? "Без названия");

  const isBackdrop = variant === "catalog" && Boolean(backdrop_path);

  const imagePath =
    variant === "catalog" ? backdrop_path || poster_path : poster_path;

  const detailPath = isTv
    ? RouteBuilder.tvDetail(movie.id)
    : RouteBuilder.movieDetail(movie.id);

  return {
    id,
    displayTitle,
    imagePath,
    imageWidth: 500,
    imageHeight: isBackdrop ? 281 : 750,
    voteAverage: vote_average,
    contentType: isTv ? ("tv" as const) : ("movie" as const),
    detailPath,
  };
};
