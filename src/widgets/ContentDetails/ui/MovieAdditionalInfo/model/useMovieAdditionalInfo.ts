import type {
  ContentCreditsDto,
  ContentDetailDto,
  MovieRatingsDto,
} from "@/entities";
import {
  CONTENT_VARIANT,
  formatCurrency,
  formatDate,
  formatRuntime,
  type ContentVariant,
} from "@/shared";

type Props = {
  content: ContentDetailDto;
  contentType: ContentVariant;
  credits?: ContentCreditsDto;
  ratings?: MovieRatingsDto;
};

export const useMovieAdditionalInfo = ({
  content,
  credits,
  ratings,
  contentType,
}: Props) => {
  const isMovie = contentType === CONTENT_VARIANT.MOVIE;
  const { vote_average, genres, production_countries } = content;

  // Режиссёр
  const directors = credits?.crew.flatMap((person) => {
    if ("job" in person) {
      return person.job === "Director" ? [person.name] : [];
    }

    return person.jobs
      .filter((job) => job.job === "Director")
      .map(() => person.name);
  });

  // Актёрский состав
  const actors = credits?.cast.slice(0, 10).map((actor) => actor.name);

  // Продолжительность фильма или эпизода сериала
  const runtime =
    "runtime" in content
      ? formatRuntime(content.runtime)
      : [...new Set(content.episode_run_time)]
          .map(formatRuntime)
          .filter(Boolean)
          .join(" / ");

  // Дата выхода
  const releaseDate =
    "release_date" in content ? content.release_date : content.first_air_date;

  // Бюджет
  const budget =
    "budget" in content ? formatCurrency(content.budget) : undefined;

  const info = [
    {
      label: "Рейтинг TMDB",
      value: vote_average.toFixed(1),
    },
    {
      label: "Рейтинг IMDb",
      value: isMovie ? ratings?.imdb?.toFixed(1) : undefined,
    },
    {
      label: "Рейтинг Кинопоиска",
      value: isMovie ? ratings?.kp?.toFixed(1) : undefined,
    },
    {
      label: "Дата выхода",
      value: formatDate(releaseDate),
    },
    {
      label: "Жанр",
      value: genres.map((genre) => genre.name).join(", "),
    },
    {
      label: "Режиссёр",
      value: directors?.join(", "),
    },
    {
      label: "Актёрский состав",
      value: actors?.join(", "),
    },
    {
      label: "Страна",
      value: production_countries.map((country) => country.name).join(", "),
    },
    {
      label: isMovie ? "Продолжительность" : "Продолжительность серии",
      value: runtime,
    },
    {
      label: "Бюджет",
      value: budget,
    },
  ];

  return { info };
};
