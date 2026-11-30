import type { ContentDetailDto } from "@/entities";
import { useMovieHero } from "../model";
import { MovieHeroBackdrop } from "./MovieHeroBackdrop";
import { MovieHeroInfo } from "./MovieHeroInfo";
import { MovieHeroActions } from "./MovieHeroActions";
import styles from "./MovieHero.module.scss";

type Props = {
  content: ContentDetailDto;
  trailerKey?: string;
};

export const MovieHero = ({ content, trailerKey }: Props) => {
  const { title, isMovie, metadata, vote_average, backdrop_path } =
    useMovieHero({ content });

  return (
    <div className={styles.hero}>
      <MovieHeroBackdrop alt={title} imagePath={backdrop_path} />

      <div className={styles.overlay}>
        <div className={styles.content}>
          <MovieHeroInfo
            title={title}
            rating={vote_average}
            metadata={metadata}
          />

          <MovieHeroActions
            title={title}
            isMovie={isMovie}
            content={content}
            trailerKey={trailerKey}
          />
        </div>
      </div>
    </div>
  );
};
