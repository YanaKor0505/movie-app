import type { ContentDetailDto } from "@/entities";
import { useState } from "react";
import { FavoriteButton } from "@/features";
import { useAuth } from "@/app/providers";
import { TrailerModal } from "./TrailerModal";
import styles from "./MovieHeroActions.module.scss";

type Props = {
  title: string;
  isMovie: boolean;
  trailerKey?: string;
  content: ContentDetailDto;
};

export const MovieHeroActions = ({
  title,
  isMovie,
  trailerKey,
  content,
}: Props) => {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const { user, isLoading } = useAuth();

  return (
    <>
      <div className={styles.actions}>
        <button
          disabled
          type="button"
          className={styles.watchButton}
          title="Источник для просмотра пока не подключён"
        >
          Смотреть {isMovie ? "фильм" : "сериал"}
        </button>

        <button
          type="button"
          disabled={!trailerKey}
          className={styles.trailerButton}
          onClick={() => setIsTrailerOpen(true)}
        >
          Трейлер
        </button>

        {!isLoading && user && (
          <FavoriteButton
            contentId={content.id}
            contentType={isMovie ? "movie" : "tv"}
            className={styles.favoriteButton}
          />
        )}
      </div>

      {isTrailerOpen && trailerKey && (
        <TrailerModal
          title={title}
          trailerKey={trailerKey}
          onClose={() => setIsTrailerOpen(false)}
        />
      )}
    </>
  );
};
