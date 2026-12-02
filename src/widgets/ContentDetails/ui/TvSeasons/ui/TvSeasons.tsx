import { type TvDetailDto } from "@/entities";
import { QueryState, Slider } from "@/shared";
import { useTvSeasons } from "../model";
import { TvEpisodeCard } from "./TvEpisodeCard";
import { TvEpisodeModal } from "./TvEpisodeModal";
import styles from "./TvSeasons.module.scss";
import clsx from "clsx";

type Props = {
  content: TvDetailDto;
};

export const TvSeasons = ({ content }: Props) => {
  const {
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
  } = useTvSeasons({ content });

  if (!seasons.length) return null;

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Сезоны и серии</h2>

      <div className={styles.seasons}>
        {seasons.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedSeasonNumber(item.season_number)}
            className={clsx(styles.seasonButton, {
              [styles.active]: selectedSeasonNumber === item.season_number,
            })}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.episodes}>
        <h3 className={styles.episodesTitle}>
          {selectedSeason?.name}
          {selectedSeason && <span>{selectedSeason.episode_count} серий</span>}
        </h3>

        {isPending && <QueryState status="loading" minHeight={200} />}

        {isError && (
          <QueryState
            status="error"
            message="Не удалось загрузить серии"
            minHeight={200}
          />
        )}

        {season?.episodes.length ? (
          <Slider
            items={season.episodes}
            getKey={(episode) => episode.id}
            slidesPerView={4}
            spaceBetween={20}
            breakpoints={{
              0: { slidesPerView: 1 },
              560: { slidesPerView: 2 },
              760: { slidesPerView: 3 },
              1000: { slidesPerView: 4 },
            }}
            renderSlide={(episode) => (
              <TvEpisodeCard
                episode={episode}
                onClick={() => setSelectedEpisode(episode)}
              />
            )}
          />
        ) : (
          !isPending &&
          !isError && <p>В этом сезоне пока нет информации о сериях</p>
        )}
      </div>

      {selectedEpisode && (
        <TvEpisodeModal
          episode={selectedEpisode}
          onClose={handleCloseEpisode}
        />
      )}
    </div>
  );
};
