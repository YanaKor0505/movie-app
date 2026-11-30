import { useTvSeason, type TvDetailDto, type TvEpisodeDto } from "@/entities";
import { useCallback, useState } from "react";

type Props = {
  content: TvDetailDto;
};

export const useTvSeasons = ({ content }: Props) => {
  // Сезоны без специальных выпусков
  const seasons = content.seasons.filter((season) => season.season_number > 0);

  // Выбранный сезон
  const [selectedSeasonNumber, setSelectedSeasonNumber] = useState<
    number | null
  >(seasons[0]?.season_number ?? null);

  // Выбранная серия для открытия модального окна
  const [selectedEpisode, setSelectedEpisode] = useState<TvEpisodeDto | null>(
    null,
  );

  // Загрузка серий выбранного сезона
  const {
    data: season,
    isPending,
    isError,
  } = useTvSeason({
    tvId: content.id,
    seasonNumber: selectedSeasonNumber ?? 0,
    enabled: selectedSeasonNumber !== null,
  });

  // Информация о выбранном сезоне
  const selectedSeason = seasons.find(
    (item) => item.season_number === selectedSeasonNumber,
  );

  // Закрытие модального окна
  const handleCloseEpisode = useCallback(() => {
    setSelectedEpisode(null);
  }, [setSelectedEpisode]);

  return {
    season,
    seasons,
    isError,
    isPending,
    selectedSeason,
    selectedEpisode,
    setSelectedEpisode,
    handleCloseEpisode,
    selectedSeasonNumber,
    setSelectedSeasonNumber,
  };
};
