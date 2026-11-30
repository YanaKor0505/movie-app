import type { TvEpisodeDto } from "@/entities";
import { formatDate, formatRuntime } from "@/shared";

// Метаданные серии
export const getEpisodeMetadata = (episode: TvEpisodeDto) => {
  return [
    {
      key: "airDate",
      value: formatDate(episode.air_date),
    },
    {
      key: "runtime",
      value: formatRuntime(episode.runtime),
    },
  ].filter((item) => item.value !== null);
};
