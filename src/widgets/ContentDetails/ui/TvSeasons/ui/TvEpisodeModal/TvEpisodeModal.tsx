import { useId } from "react";
import type { TvEpisodeDto } from "@/entities";
import { AppImage, Modal } from "@/shared";
import { getEpisodeMetadata } from "../../model";
import styles from "./TvEpisodeModal.module.scss";

type Props = {
  episode: TvEpisodeDto;
  onClose: () => void;
};

export const TvEpisodeModal = ({ episode, onClose }: Props) => {
  const titleId = useId();
  const metadata = getEpisodeMetadata(episode);

  return (
    <Modal
      onClose={onClose}
      className={styles.modal}
      ariaLabel={`Информация о серии ${episode.name}`}
    >
      <div className={styles.imageWrapper}>
        <AppImage
          alt={episode.name}
          size="w780"
          loading="eager"
          key={episode.still_path}
          imagePath={episode.still_path}
          loaderSize={60}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.heading}>
          <div>
            <p className={styles.episodeNumber}>
              {episode.season_number} сезон · {episode.episode_number} серия
            </p>

            <h2 className={styles.title} id={titleId}>
              {episode.name}
            </h2>
          </div>

          {episode.vote_average > 0 && (
            <div className={styles.rating}>
              <span>★</span>
              {episode.vote_average.toFixed(1)}
              {episode.vote_count > 0 && (
                <small>{episode.vote_count} оценок</small>
              )}
            </div>
          )}
        </div>

        <div className={styles.meta}>
          {metadata.map((item) => (
            <span key={item.key}>{item.value}</span>
          ))}
        </div>
        <div className={styles.description}>
          <h3>Описание серии</h3>
          <p>
            {episode.overview || "Описание этого эпизода пока отсутствует."}
          </p>
        </div>
      </div>
    </Modal>
  );
};
