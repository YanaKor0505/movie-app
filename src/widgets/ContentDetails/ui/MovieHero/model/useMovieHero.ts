import type { ContentDetailDto } from "@/entities";
import { formatRuntime } from "@/shared";

type Props = {
  content: ContentDetailDto;
};

export const useMovieHero = ({ content }: Props) => {
  const { backdrop_path, vote_average } = content;
  // Определяем тип контента
  const isMovie = "title" in content;
  const title = isMovie ? content.title : content.name;
  const releaseDate = isMovie ? content.release_date : content.first_air_date;
  const releaseYear = releaseDate ? new Date(releaseDate).getFullYear() : null;
  const genreNames = content.genres.map((genre) => genre.name);
  const countryNames = content.production_countries.map(
    (country) => country.name,
  );

  const runtime = isMovie
    ? formatRuntime(content.runtime)
    : content.number_of_seasons
      ? `${content.number_of_seasons} сез.`
      : null;

  const metadata = [
    releaseYear,
    genreNames.length > 0 ? genreNames.join(", ") : null,
    countryNames.length > 0 ? countryNames.join(", ") : null,
    runtime,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    title,
    isMovie,
    metadata,
    vote_average,
    backdrop_path,
  };
};
