import type { TvEpisodeDto } from "@/entities";
import { AppImage } from "@/shared";
import { getEpisodeMetadata } from "../../model";
import styles from "./TvEpisodeCard.module.scss";

type Props = {
  episode: TvEpisodeDto;
  onClick: () => void;
};

export const TvEpisodeCard = ({ episode, onClick }: Props) => {
  const metadata = getEpisodeMetadata(episode);

  return (
    <button
      type="button"
      onClick={onClick}
      className={styles.card}
      aria-label={`Подробнее о серии ${episode.episode_number}: ${episode.name}`}
    >
      <div className={styles.imageWrapper}>
        <AppImage
          alt={episode.name}
          size="w500"
          loading="lazy"
          key={episode.still_path}
          imagePath={episode.still_path}
          className={styles.image}
        />

        <span className={styles.episodeNumber}>
          Серия {episode.episode_number}
        </span>
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{episode.name}</h3>

        <div className={styles.meta}>
          {metadata.map((item) => (
            <span key={item.key}>{item.value}</span>
          ))}

          {episode.vote_average > 0 && (
            <span className={styles.rating}>
              ★ {episode.vote_average.toFixed(1)}
            </span>
          )}
        </div>

        {episode.overview && (
          <p className={styles.description}>{episode.overview}</p>
        )}
      </div>
    </button>
  );
};
